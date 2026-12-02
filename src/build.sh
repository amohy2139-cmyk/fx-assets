#!/bin/bash
# Builds ../fx.css and ../fx.js from src/header.html (the single source of truth).
set -e
cd "$(dirname "$0")"
python3 - <<'P'
import re
s=open('header.html',encoding='utf-8').read()
css=s[s.index('<style>')+7:s.index('</style>')]
js=s[s.index('<script>')+8:s.rindex('</script>')]
open('/tmp/fx.src.css','w',encoding='utf-8').write(css);open('/tmp/fx.src.js','w',encoding='utf-8').write(js)
P
npx -y esbuild@0.24 /tmp/fx.src.css --minify --outfile=../fx.css --log-level=warning
npx -y esbuild@0.24 /tmp/fx.src.js --minify --outfile=../fx.js --log-level=warning
node -e "new Function(require('fs').readFileSync('../fx.js','utf8'))"
echo "built fx.css $(wc -c <../fx.css)B, fx.js $(wc -c <../fx.js)B"
