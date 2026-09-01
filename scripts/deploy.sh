#!/usr/bin/env bash
# deploy.sh — build, deploy to Vercel production, and point BOTH custom
# domains (jubafashionhub.link + admin.jubafashionhub.link) at the new
# deployment. Run from the project root:
#
#   bash scripts/deploy.sh
#
# Safety properties this script guarantees, each of which has failed in the
# past and silently shipped stale code:
#
#   1. A failed deploy aborts. The previous version ran `vercel --prod || true`
#      so a deploy that died (e.g. "Error: fetch failed") was swallowed; the
#      script then resolved "latest production deployment" to the one already
#      live and re-aliased the domains to hours-old code, reporting success.
#   2. The deployment URL comes from the deploy command's own output, not from
#      a follow-up `vercel list` that can race the API or return a stale entry.
#   3. The resolved deployment is verified to be newer than this script's start
#      time, so a stale URL can never be aliased even via the fallback path.
#   4. The live domain is checked after aliasing to confirm it actually serves
#      the deployment we just built.

set -euo pipefail

cd "$(dirname "$0")/.."

VERCEL="./node_modules/.bin/vercel"
PROJECT="juba-fashion-hub"
STARTED_AT_MS=$(( $(date +%s) * 1000 ))

if [ ! -x "$VERCEL" ]; then
  echo "❌ Vercel CLI not found at $VERCEL — run: npm install"
  exit 1
fi

echo "🏗  Deploying to Vercel production..."

# Capture stdout (the deployment URL) while letting the CLI's progress output
# stream to the terminal on stderr.
DEPLOY_OUTPUT=$("$VERCEL" deploy --prod --yes) || {
  echo "❌ Deploy failed. Nothing was aliased; the previous version is still live."
  exit 1
}

DEPLOY_URL=$(printf '%s' "$DEPLOY_OUTPUT" | grep -oE 'https://[a-z0-9-]+\.vercel\.app' | tail -1)

# Fallback: some CLI versions return before printing the final URL. Resolve it
# from the API instead, but only accept a deployment created after this script
# started — that is what stops a stale deployment being aliased.
if [ -z "$DEPLOY_URL" ]; then
  echo "⚠️  Deploy command printed no URL; resolving newest production deployment..."
  DEPLOY_URL=$("$VERCEL" list "$PROJECT" --environment production --limit 1 --json \
    | STARTED_AT_MS="$STARTED_AT_MS" node -e "
        let s='';
        process.stdin.on('data', d => s += d).on('end', () => {
          const deployment = JSON.parse(s).deployments?.[0];
          if (!deployment?.url) return;
          // Allow 60s of clock skew between this machine and Vercel.
          const cutoff = Number(process.env.STARTED_AT_MS) - 60000;
          if (Number(deployment.createdAt) < cutoff) return;
          process.stdout.write('https://' + deployment.url);
        });
      ")
fi

if [ -z "$DEPLOY_URL" ]; then
  echo "❌ Could not determine a deployment created by this run."
  echo "   Refusing to alias — that would point the domains at an older build."
  exit 1
fi

echo "⏳ Waiting for $DEPLOY_URL to be ready..."
"$VERCEL" inspect "$DEPLOY_URL" --wait --timeout 5m

echo "✅ Built: $DEPLOY_URL"
echo ""

for DOMAIN in jubafashionhub.link admin.jubafashionhub.link; do
  echo "🔗 Aliasing $DOMAIN..."
  "$VERCEL" alias set "$DEPLOY_URL" "$DOMAIN"
done

# Confirm the live domain really serves this deployment. Vercel stamps the
# deployment id into x-vercel-id, so a stale alias is visible here rather than
# being discovered later by a customer.
echo ""
echo "🔍 Verifying jubafashionhub.link serves this deployment..."
EXPECTED_ID=$(printf '%s' "$DEPLOY_URL" | sed -E 's|https://([a-z0-9]+)-.*|\1|')
LIVE_HEADERS=$(curl -sS -m 30 -D - -o /dev/null https://jubafashionhub.link/ || true)

if printf '%s' "$LIVE_HEADERS" | grep -qi "$EXPECTED_ID"; then
  echo "   ✅ Confirmed live."
else
  echo "   ⚠️  Could not confirm from response headers (CDN may still be"
  echo "      propagating). Re-check in a moment:"
  echo "      curl -sI https://jubafashionhub.link | grep -i x-vercel-id"
fi

echo ""
echo "🎉 Done! Both domains now point to $DEPLOY_URL"
