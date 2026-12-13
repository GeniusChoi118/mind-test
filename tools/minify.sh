#!/bin/bash
# 자바스크립트 압축: 원본(js/*.js)은 그대로 두고, 페이지는 압축본만 불러옴
#  js/config.min.js  ← js/config.js
#  js/site.min.js    ← 그림·테스트 데이터·앱 파일 11개를 순서대로 합쳐 압축
# 필요: npx (Node.js). 처음 한 번은 esbuild 를 내려받아요.
cd "$(dirname "$0")/.."
ES="npx --yes esbuild@0.24.0"
$ES js/config.js --minify --target=es2017 --charset=utf8 --log-level=warning --outfile=js/config.min.js
cat js/mascot.js js/cover.js js/art.js js/manga.js js/chars.js js/tests.js js/tests-sci.js js/tests-more.js js/tests-psy.js js/tests-fun.js js/tests-mbti.js js/tests-dialect.js js/app.js \
  | $ES --minify --target=es2017 --charset=utf8 --log-level=warning --loader=js > js/site.min.js
echo "minified: config $(wc -c < js/config.min.js)B, site $(wc -c < js/site.min.js)B (원본 $(cat js/mascot.js js/cover.js js/art.js js/manga.js js/tests*.js js/app.js | wc -c)B)"
