#!/bin/bash
# build -> commit -> push. Stores load the commit-pinned files via the head snippet (GitHub API sha -> jsDelivr @sha),
# so a push is live within ~10 min with no cache purge. Optional: Cloudflare Pages fallback if CLOUDFLARE_API_TOKEN is set.
set -e
cd "$(dirname "$0")" && ./build.sh
cd .. && git add -A && (git diff --cached --quiet || git commit -qm "${1:-Update landing assets}") && git push -q origin main
for f in fx.css fx.js; do curl -s "https://purge.jsdelivr.net/gh/amohy2139-cmyk/fx-assets@main/$f" >/dev/null || true; done
if [ -n "$CLOUDFLARE_API_TOKEN" ]; then mkdir -p /tmp/fxp && cp fx.css fx.js /tmp/fxp/ && npx -y wrangler@3 pages deploy /tmp/fxp --project-name fx-store --branch main --commit-dirty=true | tail -1; fi
echo "deployed $(git rev-parse --short HEAD)"
