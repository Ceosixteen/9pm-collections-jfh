// Generates passwordless sign-in links ourselves (so we can email them via
// Resend with full branding) instead of letting Firebase's own mail system
// send its generic, unbranded email.
//
// Deliberately does NOT use the `firebase-admin` npm package — its auth
// module pulls in `jwks-rsa` -> `jose`, which hits an ESM/CJS interop crash
// under Vercel's Node serverless bundler (ERR_REQUIRE_ESM). Everything the
// Admin SDK's `generateSignInWithEmailLink` does under the hood is just a
// service-account-authenticated REST call, so we replicate that directly
// with Node's built-in `crypto` + `fetch` — the same "avoid heavy SDKs, use
// REST" approach already used elsewhere in this backend (see
// verifyFirebaseIdToken in app.ts).
import { readFileSync } from 'fs';
import crypto from 'crypto';
import { firebaseFirestoreDatabaseId, firebaseStorageBucket } from '../../src/lib/firebase.js';

interface ServiceAccount {
  client_email: string;
  private_key: string;
  project_id: string;
}

function loadServiceAccount(): ServiceAccount {
  // Production (Vercel): the full JSON is stored as one env var.
  const inline = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (inline) {
    try {
      const account = JSON.parse(inline);
      if (!account?.client_email || !account.private_key || !account.project_id) throw new Error();
      return account;
    } catch {
      throw new Error('Invalid FIREBASE_SERVICE_ACCOUNT_JSON: expected Firebase service account JSON.');
    }
  }
  // Local dev: point at the downloaded key file instead of duplicating its
  // contents into .env.local.
  const path = process.env.FIREBASE_SERVICE_ACCOUNT_JSON_PATH;
  if (path) {
    return JSON.parse(readFileSync(path, 'utf-8'));
  }
  throw new Error(
    'Missing Firebase service account credentials — set FIREBASE_SERVICE_ACCOUNT_JSON (production) or FIREBASE_SERVICE_ACCOUNT_JSON_PATH (local dev).'
  );
}

let cachedToken: { token: string; expiresAt: number } | null = null;

// Exchanges the service account's private key for a short-lived Google
// OAuth2 access token via the JWT-bearer flow (RFC 7523) — signed locally,
// no external library needed.
async function getGoogleAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 30_000) {
    return cachedToken.token;
  }

  const sa = loadServiceAccount();
  const nowSeconds = Math.floor(Date.now() / 1000);

  const header = { alg: 'RS256', typ: 'JWT' };
  const claims = {
    iss: sa.client_email,
    sub: sa.client_email,
    aud: 'https://oauth2.googleapis.com/token',
    iat: nowSeconds,
    exp: nowSeconds + 3600,
    scope: 'https://www.googleapis.com/auth/identitytoolkit https://www.googleapis.com/auth/cloud-platform',
  };

  const encodedHeader = Buffer.from(JSON.stringify(header)).toString('base64url');
  const encodedClaims = Buffer.from(JSON.stringify(claims)).toString('base64url');
  const signingInput = `${encodedHeader}.${encodedClaims}`;

  const signature = crypto.createSign('RSA-SHA256').update(signingInput).sign(sa.private_key).toString('base64url');
  const assertion = `${signingInput}.${signature}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to obtain Google access token: ${await res.text()}`);
  }

  const data: any = await res.json();
  cachedToken = { token: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return cachedToken.token;
}

type FirestoreValue = Record<string, any>;

function decodeFirestoreValue(value: FirestoreValue): any {
  if ('nullValue' in value) return null;
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return Number(value.doubleValue);
  if ('timestampValue' in value) return value.timestampValue;
  if ('referenceValue' in value) return value.referenceValue;
  if ('bytesValue' in value) return value.bytesValue;
  if ('geoPointValue' in value) return value.geoPointValue;
  if ('arrayValue' in value) {
    return (value.arrayValue?.values || []).map(decodeFirestoreValue);
  }
  if ('mapValue' in value) {
    return decodeFirestoreFields(value.mapValue?.fields || {});
  }
  return undefined;
}

function decodeFirestoreFields(fields: Record<string, FirestoreValue>): Record<string, any> {
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, decodeFirestoreValue(value)])
  );
}

function encodeFirestoreValue(value: any): FirestoreValue {
  if (value === null) return { nullValue: null };
  if (typeof value === 'string') return { stringValue: value };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('Firestore cannot store a non-finite number');
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(encodeFirestoreValue) } };
  }
  if (typeof value === 'object') {
    return { mapValue: { fields: encodeFirestoreFields(value) } };
  }
  throw new Error(`Unsupported Firestore value type: ${typeof value}`);
}

function encodeFirestoreFields(value: Record<string, any>): Record<string, FirestoreValue> {
  return Object.fromEntries(
    Object.entries(value)
      .filter(([, fieldValue]) => fieldValue !== undefined)
      .map(([key, fieldValue]) => [key, encodeFirestoreValue(fieldValue)])
  );
}

function firestoreDocumentUrl(projectId: string, collectionId: string, documentId?: string): string {
  const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/${encodeURIComponent(firebaseFirestoreDatabaseId)}/documents/${encodeURIComponent(collectionId)}`;
  return documentId ? `${base}/${encodeURIComponent(documentId)}` : base;
}

export async function readFirestoreDocument<T>(collectionId: string, documentId: string) {
  const accessToken = await getGoogleAccessToken();
  const { project_id } = loadServiceAccount();
  const response = await fetch(firestoreDocumentUrl(project_id, collectionId, documentId), {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Firestore document read failed (HTTP ${response.status})`);
  const document = await response.json();
  return {
    data: decodeFirestoreFields(document.fields || {}) as T,
    updateTime: document.updateTime as string,
  };
}

export interface FirestoreWrite {
  collectionId: string;
  documentId: string;
  fields: Record<string, unknown>;
  precondition: { updateTime: string } | { exists: boolean };
  updateMask?: string[];
}

// Returns false when a concurrent write invalidates the read used for this commit.
export async function commitFirestoreWrites(writes: FirestoreWrite[]): Promise<boolean> {
  if (writes.length === 0) return true;
  const accessToken = await getGoogleAccessToken();
  const { project_id } = loadServiceAccount();
  const database = `projects/${project_id}/databases/${firebaseFirestoreDatabaseId}`;
  const response = await fetch(`https://firestore.googleapis.com/v1/${database}/documents:commit`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      writes: writes.map(({ collectionId, documentId, fields, precondition, updateMask }) => ({
        update: {
          name: `${database}/documents/${collectionId}/${documentId}`,
          fields: encodeFirestoreFields(fields),
        },
        currentDocument: precondition,
        updateMask: updateMask && { fieldPaths: updateMask },
      })),
    }),
  });
  if (response.ok) return true;
  const payload = await response.json().catch(() => null);
  if (['ABORTED', 'FAILED_PRECONDITION', 'ALREADY_EXISTS'].includes(payload?.error?.status)) return false;
  throw new Error(`Firestore commit failed (HTTP ${response.status})`);
}

/**
 * Reads a Firestore collection through Google's authenticated REST API.
 * This avoids the browser-oriented Firebase client SDK in the serverless
 * product route and is considerably faster and more reliable on Vercel.
 */
export async function readFirestoreCollection<T>(collectionId: string): Promise<T[]> {
  const accessToken = await getGoogleAccessToken();
  const { project_id: projectId } = loadServiceAccount();
  const documents: T[] = [];
  let pageToken = '';

  do {
    const url = new URL(firestoreDocumentUrl(projectId, collectionId));
    url.searchParams.set('pageSize', '1000');
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!response.ok) {
      throw new Error(`Firestore REST read failed (HTTP ${response.status}): ${await response.text()}`);
    }

    const payload: any = await response.json();
    for (const document of payload.documents || []) {
      documents.push(decodeFirestoreFields(document.fields || {}) as T);
    }
    pageToken = payload.nextPageToken || '';
  } while (pageToken);

  return documents;
}

export async function writeFirestoreDocument(
  collectionId: string,
  documentId: string,
  value: Record<string, any>
): Promise<void> {
  const accessToken = await getGoogleAccessToken();
  const { project_id: projectId } = loadServiceAccount();
  const response = await fetch(firestoreDocumentUrl(projectId, collectionId, documentId), {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ fields: encodeFirestoreFields(value) }),
  });
  if (!response.ok) {
    throw new Error(`Firestore REST write failed (HTTP ${response.status}): ${await response.text()}`);
  }
}

export async function deleteFirestoreDocument(collectionId: string, documentId: string): Promise<void> {
  const accessToken = await getGoogleAccessToken();
  const { project_id: projectId } = loadServiceAccount();
  const response = await fetch(firestoreDocumentUrl(projectId, collectionId, documentId), {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok && response.status !== 404) {
    throw new Error(`Firestore REST delete failed (HTTP ${response.status}): ${await response.text()}`);
  }
}

// Generates a real Firebase email-link sign-in URL without triggering
// Firebase's own email send (returnOobLink is only honored for
// service-account-authenticated callers) — the link is identical in form to
// one Firebase would have emailed itself, so the existing client-side
// isSignInWithEmailLink/signInWithEmailLink flow keeps working unchanged.
export async function generateEmailSignInLink(email: string, continueUrl: string): Promise<string> {
  const accessToken = await getGoogleAccessToken();

  const res = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      requestType: 'EMAIL_SIGNIN',
      email,
      continueUrl,
      canHandleCodeInApp: true,
      returnOobLink: true,
    }),
  });

  if (!res.ok) {
    throw new Error(`Failed to generate sign-in link: ${await res.text()}`);
  }

  const data: any = await res.json();
  if (!data.oobLink) {
    throw new Error('Firebase did not return a sign-in link');
  }
  return data.oobLink;
}

// Uploads an image to Firebase Storage entirely server-side, using the same
// service account as everything else in this file. Deliberately NOT done via
// the client-side Firebase Storage SDK — the admin panel doesn't sign
// visitors into Firebase Auth (it uses its own cookie-based session), so a
// direct browser upload would be rejected by Storage's default security
// rules with no clean way around it. A service-account-authenticated request
// to the underlying Cloud Storage API bypasses Firebase Storage Rules
// entirely (they only govern client-SDK/Firebase-Auth-context requests), so
// this works regardless of what the rules say — only reads need a public
// rule, since customers' browsers load the resulting image URL directly.
export async function uploadImageToStorage(
  base64Data: string,
  contentType: string,
  filename: string
): Promise<string> {
  const accessToken = await getGoogleAccessToken();
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '-');
  const objectPath = `products/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(base64Data, 'base64');

  const uploadRes = await fetch(
    `https://storage.googleapis.com/upload/storage/v1/b/${encodeURIComponent(firebaseStorageBucket)}/o?uploadType=media&name=${encodeURIComponent(objectPath)}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': contentType || 'application/octet-stream',
      },
      body: buffer,
    }
  );

  if (!uploadRes.ok) {
    throw new Error(`Storage upload failed (HTTP ${uploadRes.status}): ${await uploadRes.text()}`);
  }

  // No download token needed: Storage Rules for this bucket allow public
  // reads (`allow read: if true`), so the plain alt=media URL resolves for
  // anyone, same as any other public asset. A token is only necessary to
  // punch through rules that would otherwise require auth.
  const encodedPath = encodeURIComponent(objectPath);
  return `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(firebaseStorageBucket)}/o/${encodedPath}?alt=media`;
}

// ---------------------------------------------------------------------------
// Firestore reads over REST
// ---------------------------------------------------------------------------
//
// The storefront's catalogue endpoints used to read Firestore through the
// *client* SDK (`getDocs`). That SDK opens a WebChannel/gRPC stream and
// expects a long-lived browser session; inside a serverless function each
// invocation pays the full connection setup again, which pushed
// /api/products to 8-45s once the catalogue passed a hundred documents.
//
// The REST API is a single authenticated HTTPS GET with no stream to
// establish, so it returns in well under a second from the same function.
// This mirrors the approach already taken elsewhere in this file: talk to
// Google's REST endpoints directly instead of pulling in a heavy SDK.

/** Unwraps one Firestore REST `Value` into its plain JavaScript equivalent. */
function decodeValue(value: any): unknown {
  if (value == null) return null;
  if ('nullValue' in value) return null;
  if ('booleanValue' in value) return value.booleanValue;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('bytesValue' in value) return value.bytesValue;
  if ('referenceValue' in value) return value.referenceValue;
  if ('geoPointValue' in value) return value.geoPointValue;
  if ('arrayValue' in value) {
    return (value.arrayValue.values ?? []).map(decodeValue);
  }
  if ('mapValue' in value) {
    return decodeFields(value.mapValue.fields ?? {});
  }
  return null;
}

function decodeFields(fields: Record<string, any>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    out[key] = decodeValue(value);
  }
  return out;
}

/**
 * Reads every document in a top-level Firestore collection via the REST API,
 * following pagination until the collection is exhausted or `maxDocuments` is
 * reached. Documents are returned as plain objects, matching what
 * `snapshot.docs.map((d) => d.data())` produced before.
 */
export async function listCollectionDocuments<T = Record<string, unknown>>(
  collectionId: string,
  maxDocuments = 1000,
): Promise<T[]> {
  const accessToken = await getGoogleAccessToken();
  const { project_id: projectId } = loadServiceAccount();
  const baseUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${encodeURIComponent(collectionId)}`;

  const documents: T[] = [];
  let pageToken: string | undefined;

  do {
    const params = new URLSearchParams({
      pageSize: String(Math.min(300, maxDocuments - documents.length)),
    });
    if (pageToken) params.set('pageToken', pageToken);

    const res = await fetch(`${baseUrl}?${params}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!res.ok) {
      throw new Error(`Firestore REST read of "${collectionId}" failed (HTTP ${res.status}): ${await res.text()}`);
    }

    const body: any = await res.json();
    for (const doc of body.documents ?? []) {
      documents.push(decodeFields(doc.fields ?? {}) as T);
    }
    pageToken = body.nextPageToken;
  } while (pageToken && documents.length < maxDocuments);

  return documents;
}
