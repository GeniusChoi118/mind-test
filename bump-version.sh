#!/bin/bash
# 배포 전에 실행: 브라우저가 예전 js/css 를 쓰지 않도록 버전 번호를 바꿈
cd "$(dirname "$0")"
V=$(date +%Y%m%d%H%M)
sed -i -E "s#((src|href)=\"(js|css)/[A-Za-z0-9._-]+\.(js|css))(\?v=[0-9]+)?\"#\1?v=$V\"#g" index.html test.html about.html privacy.html
echo "version $V"
