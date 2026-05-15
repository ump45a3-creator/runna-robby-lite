# LunaLobby Lite Prototype

저사양 환경에서도 빠르게 동작하는 **캐릭터 채팅 서비스 전체 화면** 정적 웹사이트입니다.

## 파일 구조

- `index.html`: 홈
- `assets/site.css`: 공통 색상/디자인/레이아웃
- `assets/site.js`: 공통 메뉴 토글 및 연도 표시
- `lobby.html`: 로비 메인 (탐색/필터/피드 시스템)
- `assets/lobby.js`: 로비 필터/탭/검색/갱신 시스템
- `notice.html`: 공지사항
- `ranking.html`: 랭킹
- `signup.html`: 회원가입
- `login.html`: 로그인
- `payment.html`: 결제
- `mypage.html`: 마이페이지
- `self-intro.html`: 자기소개
- `character-intro.html`: 캐릭터 소개
- `create.html`: 제작페이지 (로어북/캐릭터/세계관/이미지 설정)
- `data/sample-lorebook.json`: 샘플 데이터

## 실행

```bash
python -m http.server 8080
```

브라우저에서 `http://localhost:8080` 접속.
