#!/bin/sh
# Setzt engine.js in page.html ein und schreibt die fertige Seite nach projekte/logicals/
cd "$(dirname "$0")" && python3 - <<'P'
s = open('page.html', encoding='utf-8').read()
s = s.replace('/*ENGINE*/', open('engine.js', encoding='utf-8').read())
s = s.replace('<title>Logicals</title>', '<title>Logicals</title>\n<meta name="robots" content="noindex">')
open('../../projekte/logicals/index.html', 'w', encoding='utf-8').write(s)
P
