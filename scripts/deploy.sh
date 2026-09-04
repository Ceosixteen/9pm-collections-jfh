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

# Recent CLI versions emit a JSON envelope on stdout; older ones print the
# bare URL. Prefer the structured field and fall back to a scan of the text.
DEPLOY_URL=$(printf '%s' "$DEPLOY_OUTPUT" | node -e "
  let s='';
  process.stdin.on('data', d => s += d).on('end', () => {
    try {
      const url = JSON.parse(s)?.deployment?.url;
      if (url) return process.stdout.write(url.startsWith('http') ? url : 'https://' + url);
    } catch {}
    const match = s.match(/https:\/\/[a-z0-9-]+\.vercel\.app/);
    if (match) process.stdout.write(match[0]);
  });
" 2>/dev/null || true)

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

# Confirm both domains actually resolve to this deployment by asking Vercel
# which aliases it holds. This is checked against the API rather than by
# fetching the site: response headers don't carry the deployment id, and
# comparing the served JS bundle hash gives false alarms because Vercel's
# build environment produces different content hashes than a local build.
echo ""
echo "🔍 Verifying aliases resolve to this deployment..."
ALIASES=$("$VERCEL" inspect "$DEPLOY_URL" 2>&1 || true)

VERIFY_FAILED=0
for DOMAIN in jubafashionhub.link admin.jubafashionhub.link; do
  if printf '%s' "$ALIASES" | grep -q "https://$DOMAIN\b"; then
    echo "   ✅ $DOMAIN"
  else
    echo "   ❌ $DOMAIN is NOT pointing at this deployment"
    VERIFY_FAILED=1
  fi
done

if [ "$VERIFY_FAILED" -eq 1 ]; then
  echo ""
  echo "❌ Deployment built but at least one domain was not aliased to it."
  exit 1
fi

echo ""
echo "🎉 Done! Both domains now point to $DEPLOY_URL"
