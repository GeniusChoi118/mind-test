# 테스트 할래말래 — 심리테스트 사이트

빌드 과정이 필요 없는 정적 사이트(HTML/CSS/JS)입니다. 무료 호스팅에 그대로 올리면 됩니다.

## 구조
```
index.html      메인 (테스트 목록)
test.html       테스트 진행 + 결과 (?t=테스트ID&r=결과키 로 결과 공유)
about.html      사이트 소개 (애드센스 심사용)
privacy.html    개인정보처리방침 (애드센스 필수)
js/config.js    ★ 설정: 도메인, 애드센스, GA, 카카오 키
js/tests.js     ★ 재미 테스트 데이터 + 카테고리 목록
js/tests-sci.js ★ 연구 기반 테스트 (Big5, 애착, RIASEC — 5점 척도)
js/tests-more.js★ 추가 재미 테스트 (가족·덕질·엔터·우정·일상·취미·연애)
js/tests-psy.js ★ 연구 기반 검사 2차 (사랑의 삼각형, 가트맨, 사티어, HSP, 크로노타입, 번아웃 등 12종)
js/cover.js     세로형 포스터 썸네일 10가지 스타일 (test.style 로 지정)
js/mascot.js    캐릭터 일러스트(SVG) — 결과마다 look 으로 모양 지정
js/app.js       동작 로직
ads.txt         애드센스 승인 후 pub ID로 교체
```

## 로컬 실행
```
cd simtest && python3 -m http.server 8000
# http://localhost:8000
```

## 배포 (무료)
- **Cloudflare Pages / Netlify**: 폴더를 드래그 앤 드롭하면 끝
- **GitHub Pages**: 저장소에 올리고 Settings → Pages
- 도메인은 꼭 구매해서 연결하세요 (연 1~2만 원). 애드센스 승인에 유리합니다.

## 수익화 순서
1. 배포 + 도메인 연결 → `config.js`의 `siteUrl`, `robots.txt` 도메인 수정
2. 테스트를 **최소 15~20개 이상**으로 늘리기 (콘텐츠가 적으면 애드센스 거절됨)
3. Google Search Console 등록, 네이버 서치어드바이저 등록
4. Google AdSense 신청 → 승인되면
   - `config.js` → `adsenseClient: 'ca-pub-...'`, `adSlots`에 광고 단위 ID 입력
   - `ads.txt`의 `pub-0000000000000000`을 본인 ID로 교체
5. (선택) 카카오 개발자센터에서 JS 키 발급 → `kakaoKey` 입력, 사이트 도메인 등록
6. 1200×630 공유 이미지를 `og.png`로 추가

## 테스트 추가 방법
`js/tests.js` 배열에 객체 하나 추가:
- `questions[].a` = `[보기 문구, { 결과키: 점수 }]`
- `results` 에 결과키별 내용 작성 (title, sub, color, look, tags, desc, strengths, weaknesses, advice, good, bad)
- `featured: true` 면 메인 배너, `isNew: true` 면 NEW 표시

## 연구 기반 테스트 추가 방법
`kind: 'likert'`, `scale`(5개 보기), `dims`(차원별 이름과 hi/mid/lo 해석), `items`({ q, d, r }) 를 넣으면 돼요.
- `r: true` 는 역채점 문항
- `mode`: top(가장 높은 차원, low 옵션으로 전부 낮을 때 별도 결과) · quad(2차원 4유형) · combo(차원별 높/낮 조합) · total(평균 점수 구간) · ladder(단계 판정)
- `kind: 'choice'` 는 보기마다 점수가 다른 객관식 (크로노타입 참고)
- 썸네일: `style`(bubble·neon·gradient·comic·paper·retro·night·gauge·split·sticker), `ct`(표지 제목 줄), `cs`(표지 부제), `sym`(gradient 기호)
- `source` 에 근거 문헌과 한계를 꼭 적어 주세요 (결과 화면에 표시됨)

## 배포할 때
수정 후 `./bump-version.sh` 를 실행하고 push 하세요. 브라우저가 예전 파일을 쓰지 않게 됩니다.

## 주의
- 광고를 클릭 유도하거나 버튼 바로 옆에 붙이면 애드센스 정책 위반 → 계정 정지될 수 있음
- 기존 사이트(푸망 등)의 테스트 문구·이미지를 복사하지 말 것 (저작권)

## 테스트별 페이지 · 공유 이미지 · 칼럼
- 테스트 주소는 `사이트주소/<테스트id>/` 예요. 예전 주소(`test.html?t=id`)는 자동으로 새 주소로 이동해요.
- `./bump-version.sh` 를 실행하면 `tools/build-pages.js` 가 함께 돌아서 테스트별 페이지(`<id>/index.html`)와 `sitemap.xml` 을 다시 만들어요. 테스트를 추가·수정했다면 꼭 실행하세요.
- 공유 미리보기 이미지(`og/<id>.png`)는 `tools/make-og.js` 로 만들어요. (Playwright 필요, 로컬 서버를 8765 포트로 켠 뒤 실행)
- 심리 칼럼은 `articles/` 폴더에 있어요. 새 글은 기존 글 파일을 복사해서 내용만 바꾸고, `articles/index.html` 목록에 추가하세요.
- 문의 메일은 `js/config.js` 의 `contactEmail` 에 넣으면 문의하기 페이지에 표시돼요.
