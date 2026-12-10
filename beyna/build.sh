#!/bin/bash
# Builds ../bn.css and ../bn.js for the beyna store (separate from fx.* used by stridewear/bejama).
set -e
cd "$(dirname "$0")"
cat src/data.js src/app.js > /tmp/bn.src.js
npx -y esbuild@0.24 src/bn.css --minify --charset=utf8 --outfile=../bn.css --log-level=warning
npx -y esbuild@0.24 /tmp/bn.src.js --minify --charset=utf8 --outfile=../bn.js --log-level=warning
node -e "new Function(require('fs').readFileSync('../bn.js','utf8'))"
echo "built bn.css $(wc -c <../bn.css)B, bn.js $(wc -c <../bn.js)B"
