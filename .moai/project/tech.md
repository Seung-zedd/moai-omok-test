# Omok 기술 스택 (tech.md)

**상태**: ✅ 구현 완료 (Implemented) — SPEC-OMOK-001 완료, 33/33 테스트 통과, 브라우저 검증 완료

---

## 기술 스택 개요

| 계층 | 기술 | 비고 |
|------|------|------|
| 마크업 | HTML5 | 시맨틱 구조, `<div>` 기반 보드 컨테이너 |
| 스타일 | Tailwind CSS (Play CDN) + 최소 커스텀 CSS | 유틸리티 클래스 기반, Grid 레이아웃, 돌 렌더링 |
| 로직 | Vanilla JavaScript (ES Modules) | 프레임워크·빌드 도구 없음 |
| 의존성 | Tailwind Play CDN 1건 (런타임 `<script>`) | 그 외 외부 라이브러리 미사용 |
| 빌드 | 없음 | 트랜스파일/번들 단계 없음 (CDN으로 무빌드 유지) |

---

## 프레임워크·빌드 도구를 쓰지 않는 이유

- **MVP + 무의존성 목표**: 핵심 기능(보드/착수/승패/재시작)은 라이브러리 없이 충분히 구현 가능하며, 폴더를 브라우저에서 여는 것만으로 동작해야 함.
- **학습·이식성**: 바닐라 JS는 빌드 환경 설정 없이 누구나 즉시 읽고 실행 가능. 정적 호스팅(예: GitHub Pages)에 그대로 배포 가능.
- **단순한 배포**: `npm install`, 번들러, 트랜스파일 단계가 없어 유지보수 표면적이 작음.

---

## 스타일링: Tailwind CSS (Play CDN)

- **도입 방식**: Tailwind Play CDN — `index.html` `<head>`에 `<script src="https://cdn.tailwindcss.com"></script>` 한 줄로 추가. 빌드 단계·Node 환경 없이 유틸리티 클래스 사용. tech.md의 "무빌드·브라우저에서 바로 실행" 원칙 유지.
- **트레이드오프**: Play CDN은 런타임 JIT라 프로덕션 트리셰이킹·최적화는 약함. 게임 MVP 규모에서는 영향이 미미하며, 추후 필요 시 Tailwind CLI 빌드로 전환 가능.
- **디자인 시스템**: ui-ux-pro-max로 생성한 `클래식 블랙+골드`(Exaggerated Minimalism) 방향 적용. 토큰은 `.moai/design/design-system/omok/MASTER.md` 참조.
  - 색상: Primary `#171717`(먹빛 블랙) · CTA `#D4AF37`(골드) · Background `#FFFFFF` · Text `#171717`
  - 폰트: Cormorant Garamond(제목) / Libre Baskerville(본문) — Google Fonts CDN
  - 접근성: WCAG AA 대비, 아이콘은 이모지 대신 SVG(Heroicons/Lucide), `prefers-reduced-motion` 존중
- **커스텀 CSS**: Tailwind로 표현이 어려운 보드 격자선·돌 디테일은 최소한의 커스텀 CSS로 보완.

---

## JavaScript 구성 방식: ES Modules 권장

- `js/main.js`, `board.js`, `game.js`, `ai.js`를 `<script type="module">`로 로드.
- 모듈 간 명확한 `import`/`export`로 관심사 분리(보드 상태 / 게임 규칙 / AI / UI 연결).
- 단점: `file://`로 직접 열면 브라우저 CORS 정책상 ES Module 로드가 차단될 수 있음 → 아래 "개발 환경"의 로컬 정적 서버 사용 권장.
- 대안: 모듈을 쓰지 않고 단일 `<script>`로 합치면 `file://` 직접 실행이 가능하지만, 코드 분리가 약해짐. **MVP에서는 ES Modules + 로컬 서버**를 기본 권장.

---

## 렌더링 방식: DOM Grid vs Canvas

| 방식 | 장점 | 단점 | 30×30 보드 적합성 |
|------|------|------|-------------------|
| **DOM Grid (CSS Grid + div 셀)** | 클릭 이벤트·접근성·디버깅 단순, 구현 직관적 | 셀 수가 많으면 DOM 노드 증가 | 900개 셀(30×30) — 정적 그리드라 현대 브라우저에서 무리 없음 |
| **Canvas 2D** | 다수 셀 렌더링 효율적, 자유로운 그리기 | 클릭 좌표→격자 변환 직접 처리, 접근성 약함 | 셀이 매우 많아질 때 유리 |

**권장**: **DOM Grid**. 30×30(=900칸)은 정적 그리드이므로 DOM 방식으로 충분하며, 클릭 처리와 구현 단순성에서 유리함. 향후 보드가 더 커지거나 애니메이션이 필요해지면 Canvas로 전환 고려.

---

## 보드 크기 관련 기술 참고 (30×30)

- **사용자 지정 보드**: 표준 오목은 15×15(또는 19×19)이나, 본 프로젝트는 **30×30 대형 보드**(사용자 요청)를 사용.
- **승리 조건은 그대로 5목**: 보드만 커지고 "연속 5개" 승리 규칙은 동일.
- **AI 성능 고려**: 보드가 900칸으로 커지면 전체 칸 완전 탐색은 비용이 큼. MVP AI는 전체 탐색 대신 **착수된 돌 주변(근접 후보 칸)만 평가**하는 휴리스틱으로 구현해 반응성을 확보할 것.
- **승패 검사 최적화**: 매 착수마다 보드 전체를 훑지 말고, **마지막 착수 위치를 기준으로 4방향(수평/수직/대각선 2종)** 연속 개수만 검사 → O(1)에 가깝게 처리.

---

## 개발 환경 요구사항

- **브라우저**: 최신 Chrome / Firefox / Safari / Edge (ES2015+ 지원)
- **에디터**: 임의의 텍스트 에디터 (VS Code 권장)
- **로컬 실행(ES Modules 사용 시)**: 간단한 정적 서버 필요
  - `python -m http.server 8000` 후 `http://localhost:8000` 접속
  - 또는 `npx serve` / VS Code "Live Server" 확장
- **단일 스크립트 방식 선택 시**: `index.html`을 브라우저에서 직접 열어도 동작

---

## 실행 및 배포

| 항목 | 방법 |
|------|------|
| 로컬 실행 | 로컬 정적 서버 실행 후 `index.html` 접속 (ES Modules), 또는 파일 직접 열기(단일 스크립트) |
| 배포 | 정적 파일 그대로 업로드 — GitHub Pages, Netlify, Vercel, 임의 정적 호스팅 |
| 빌드 단계 | 없음 (소스 = 배포 산출물) |

---

## 비기술 범위 (명시적 제외)

- 백엔드 서버, 데이터베이스, 인증
- 번들러(Webpack/Vite/esbuild), 트랜스파일러(Babel/TypeScript)
- 외부 UI/게임 프레임워크(React, Phaser 등)
- 네트워크/온라인 멀티플레이 (별도 아키텍처 필요)

---

**상태**: ✅ 구현 완료 — 기술 결정 확정. DOM Grid 방식 채택, ES Modules + node:test 구성 사용.
