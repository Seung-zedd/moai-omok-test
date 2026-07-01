# 오목 (Omok) — 브라우저 AI 대전 오목 게임

싱글 플레이 오목(gomoku) 게임. 사람(흑돌, 선공)이 AI(백돌)와 대국하며 5목을 먼저 완성하는 쪽이 승리합니다.

<br>

⚠️이 레포는 순전히 MoAI-ADK를 활용해서 만든 AI-오케스트레이션 및 클로드 코드를 접목해서 만든 산출물로, **SPEC 단계에서만 제가 개입**하였고, 나머지는 순전히 에이전트가 만들었습니다. 본 레포의 목적은 MoAI-ADK를 활용해서 에이전트 팀 워크플로우가 어떻게 동작하는지를 파악하기 위한 용도입니다.

<br>

## 기능

- **30×30 대형 보드**: 표준 오목의 15×15보다 더 넓은 게임 공간 제공
- **흑돌(사람) vs 백돌(AI)**: 싱글 플레이 모드로 AI와 대국
- **5목 승리**: 가로, 세로, 대각선 중 한 방향으로 5개 이상 연속 시 승리 (자유 규칙 — 장목/6목 이상도 승리 인정)
- **근접 휴리스틱 AI**: 기존 돌 주변만 탐색하는 효율적인 AI 알고리즘
- **AI 4단계 우선순위**:
  1. 즉시 승리 수를 두면 그것을 선택
  2. 상대의 즉시 승리를 막아야 하면 그것을 선택
  3. 자신의 연속 라인을 늘리는 공격 위치를 선택
  4. 기존 돌 근처 합리적인 위치에 착수
- **승리 라인 강조**: 게임 종료 시 5목을 이루는 돌들을 골드 색으로 강조 표시
- **게임 재시작**: 종료 후 "새 게임" 버튼으로 깨끗한 대국 시작

## 플레이 방법

1. **로컬 서버 실행**
   ```bash
   # npm 설치 환경이 있다면
   npx serve .
   
   # 또는 Python 사용
   python -m http.server 3000
   
   # 또는 VS Code Live Server 확장 사용
   ```

2. **브라우저에서 열기**
   - http://localhost:3000 접속

3. **돌 놓기**
   - 보드의 빈칸을 클릭하여 흑돌 배치
   - AI가 자동으로 백돌을 놓음
   - 5목 완성 시 게임 종료

## 설치 및 실행

### 요구사항

- 최신 브라우저 (Chrome, Firefox, Safari, Edge) — ES2015+ 지원 필요
- 정적 서버 (ES Modules 사용 때문에 file:// 직접 열기 불가)

### 로컬 실행

```bash
# 방법 1: Node.js 환경
npm install  # 선택사항 (serve 패키지 사용 시)
npx serve .

# 방법 2: Python
python -m http.server 3000

# 방법 3: VS Code
# Live Server 확장 설치 후 "Go Live" 버튼 클릭
```

그 후 http://localhost:3000 (또는 VS Code 자동 포트)에서 접속합니다.

## 테스트 실행

```bash
npm test
```

예상 결과: 33/33 테스트 통과

## 기술 스택

| 계층 | 기술 |
|------|------|
| 마크업 | HTML5 |
| 스타일 | CSS Grid · Tailwind CSS Play CDN |
| 로직 | Vanilla JavaScript (ES Modules) |
| 폰트 | Google Fonts (Cormorant Garamond + Libre Baskerville) |
| 색상 | Classic Black + Gold (Primary #171717, CTA #D4AF37) |
| 테스트 | node:test (내장 테스트 러너) |

### 특징

- **무빌드**: 트랜스파일, 번들 단계 없음
- **무외부의존성**: 스크립트 파일만으로 동작
- **모듈식 구조**:
  - `js/board-state.js` — 보드 상태 모델
  - `js/win-checker.js` — 승패 판정 로직
  - `js/ai.js` — AI 수 생성
  - `js/main.js` — DOM 이벤트 바인딩

## 파일 구조

```
moai-omok-test/
├── index.html          # 게임 페이지
├── css/
│   └── style.css       # CSS Grid, 돌 렌더링
├── js/
│   ├── main.js         # 메인 진입점, 이벤트 핸들링
│   ├── board-state.js  # 보드 상태 관리
│   ├── win-checker.js  # 승패 판정 (4방향)
│   └── ai.js           # AI 플레이어
├── test/
│   ├── board-state.test.js
│   ├── win-checker.test.js
│   └── ai.test.js
├── package.json        # Node.js 설정
└── README.md           # 이 파일
```

## 라이센스

이 프로젝트는 학습 및 데모 목적으로 작성되었습니다.

## 피드백

버그 리포트나 기능 제안은 이슈 트래커를 통해 보내주세요.
