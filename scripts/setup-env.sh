#!/usr/bin/env bash
# Adds all required env vars to the juba-fashion-hub Vercel project.
# Run this script from the project root: bash scripts/setup-env.sh
# Each value is prompted with hidden input — nothing appears in your terminal or shell history.

set -e
cd "$(dirname "$0")/.."

VERCEL="./node_modules/.bin/vercel"
PROJECT="juba-fashion-hub"

add_env() {
  local key="$1"
  local value="$2"
  printf '%s' "$value" | $VERCEL env add "$key" production --force 2>&1 | tail -1
}

echo ""
echo "=== Juba Fashion Hub — Vercel Env Setup ==="
echo "This will add all required env vars to the '$PROJECT' project."
echo "Paste or type each value when prompted (input is hidden)."
echo ""

read -rsp "ADMIN_USERNAME (e.g. admin): " ADMIN_USERNAME_VAL; echo
read -rsp "ADMIN_PASSWORD: " ADMIN_PASSWORD_VAL; echo
read -rsp "ADMIN_SESSION_SECRET (any long random string): " ADMIN_SESSION_SECRET_VAL; echo
read -rsp "GROQ_API_KEY: " GROQ_API_KEY_VAL; echo
read -rsp "TELEGRAM_BOT_TOKEN: " TELEGRAM_BOT_TOKEN_VAL; echo
read -rsp "TELEGRAM_CHAT_ID: " TELEGRAM_CHAT_ID_VAL; echo
read -rsp "RESEND_API_KEY: " RESEND_API_KEY_VAL; echo
echo ""
echo "FIREBASE_SERVICE_ACCOUNT_JSON — paste the full JSON on one line, then press Enter:"
read -rsp "" FIREBASE_JSON_VAL; echo

echo ""
echo "Adding env vars to Vercel project '$PROJECT'..."
echo ""

add_env "ADMIN_USERNAME"             "$ADMIN_USERNAME_VAL"       && echo "  ✓ ADMIN_USERNAME"
add_env "ADMIN_PASSWORD"             "$ADMIN_PASSWORD_VAL"       && echo "  ✓ ADMIN_PASSWORD"
add_env "ADMIN_SESSION_SECRET"       "$ADMIN_SESSION_SECRET_VAL" && echo "  ✓ ADMIN_SESSION_SECRET"
add_env "GROQ_API_KEY"               "$GROQ_API_KEY_VAL"         && echo "  ✓ GROQ_API_KEY"
add_env "TELEGRAM_BOT_TOKEN"         "$TELEGRAM_BOT_TOKEN_VAL"   && echo "  ✓ TELEGRAM_BOT_TOKEN"
add_env "TELEGRAM_CHAT_ID"           "$TELEGRAM_CHAT_ID_VAL"     && echo "  ✓ TELEGRAM_CHAT_ID"
add_env "RESEND_API_KEY"             "$RESEND_API_KEY_VAL"        && echo "  ✓ RESEND_API_KEY"
add_env "FIREBASE_SERVICE_ACCOUNT_JSON" "$FIREBASE_JSON_VAL"     && echo "  ✓ FIREBASE_SERVICE_ACCOUNT_JSON"

echo ""
echo "All env vars added. Redeploying now..."
echo ""

bash scripts/deploy.sh

echo ""
echo "Done! The site is live with all env vars configured."
echo "After deploy, register the Telegram webhook from the admin back office Settings tab."
