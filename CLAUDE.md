# From Sand to Silicon — 프로젝트 지침

비전공자가 쉽게 읽는 책 형식의 반도체 웹앱. 주요 반도체 회사의 뉴스를 함께 보여 준다.

## 원칙
- 사용자는 비개발자다. 설명과 화면 문구는 쉬운 한국어로 쓴다.
- 인터넷에 공개될 수 있으므로 **회사 내부 자료, 고객 거래 정보, 개인 정보, 로컬 경로를 앱에 넣지 않는다.**
- 기사 본문을 복사하지 않는다. 제목, 직접 쓴 짧은 요약, 원문 링크만 보여 준다.
- 공개 사이트에는 `docs/source-terms.md`에서 허용으로 표시한 출처만 싣는다.
- 매일 예약 작업은 `data/summaries.json`과 `data/public-snapshot.json`만 자동으로 올린다. 그 밖의 `git push`는 사용자 확인 후에 한다.

## 구조
- `index.html`, `style.css`, `src/` — 앱 화면. 책 내용은 `src/book.js`.
- `scripts/fetch-news.mjs` — 뉴스 수집. 출처 목록은 `scripts/lib/news.mjs`.
- `data/summaries.json` — 쉬운 한국어 요약. 작성 방법은 `docs/summarize-task.md`.
- `.github/workflows/pages.yml` — 매일 수집·배포. 새 공개 파일은 여기와 `scripts/serve.mjs` 허용 목록에 함께 추가한다.

## 확인
- 테스트: `node --test tests/*.test.mjs`
- 미리보기: `node scripts/serve.mjs` (http://localhost:8321)
