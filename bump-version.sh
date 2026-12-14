#!/bin/bash
# 배포 전에 실행: 브라우저가 예전 js/css 를 쓰지 않도록 버전 번호를 바꾸고, 테스트별 페이지를 다시 만듦
cd "$(dirname "$0")"
V=$(date +%Y%m%d%H%M)
./tools/minify.sh
sed -i -E "s#((src|href)=\"/?(js|css)/[A-Za-z0-9._-]+\.(js|css))(\?v=[0-9]+)?\"#\1?v=$V\"#g" index.html test.html about.html privacy.html contact.html 404.html articles/*.html
node tools/seo.js
python3 tools/make-thumbs.py
node tools/build-pages.js
echo "version $V"
