## Task Decomposition
SPEC: SPEC-OMOK-001

| Task ID | Description | Requirements | Dependencies | Planned Files | Status |
|---------|-------------|--------------|--------------|---------------|--------|
| T-000 | 프로젝트 스캐폴드 — package.json("type":"module"), 디렉터리 구조, 빈 소스 파일 스텁 | NFR-TECH-001 | - | package.json | completed |
| T-001 | createBoard() + createGameState() — 30×30 null 배열, 초기 상태 객체 | REQ-OMOK-001, REQ-OMOK-002 | T-000 | js/board-state.js | pending |
| T-002 | isValid(board, row, col) — 범위 검사(0≤row,col<30) + 비점유 검사 | REQ-OMOK-006, REQ-OMOK-007 | T-001 | js/board-state.js | pending |
| T-003 | placeStone(board, row, col, player) — 불변 복사 후 착수 반환, isValid 실패 시 null | REQ-OMOK-005 | T-002 | js/board-state.js | pending |
| T-004 | checkWin() 기본 구조 — { won:false, winLine:[] } 반환 기본형 | REQ-OMOK-016 | T-001 | js/win-checker.js | pending |
| T-005 | checkWin() 가로(horizontal) 5목 탐지 + winLine 반환 | REQ-OMOK-014, REQ-OMOK-016 | T-004 | js/win-checker.js | pending |
| T-006 | checkWin() 세로(vertical) 5목 탐지 | REQ-OMOK-015, REQ-OMOK-016 | T-004 | js/win-checker.js | pending |
| T-007 | checkWin() 대각선↘(row+1,col+1) 5목 탐지 | REQ-OMOK-014, REQ-OMOK-016 | T-004 | js/win-checker.js | pending |
| T-008 | checkWin() 대각선↙(row+1,col-1) 5목 탐지 | REQ-OMOK-014, REQ-OMOK-016 | T-004 | js/win-checker.js | pending |
| T-009 | checkWin() 장목(6목 이상) 승리 인정 — count>=5 조건 (NFR-RULE-001) | NFR-RULE-001 | T-005 | js/win-checker.js | pending |
| T-010 | checkWin() 경계 안전성 — 코너(0,0), 엣지(0,4), (29,29) 인덱스 오범위 방지 | REQ-OMOK-016 | T-005,T-006,T-007,T-008 | js/win-checker.js | pending |
| T-011 | checkWin() winLine 좌표 순서 — (7,3)~(7,7) 가로 5목 → [{row:7,col:3},...,{row:7,col:7}] | REQ-OMOK-019 | T-005 | js/win-checker.js | pending |
| T-012 | getCandidates(board) — 기존 돌 ±2칸 이내 빈 칸 집합, 고립 칸 미포함 | REQ-OMOK-012 | T-001 | js/ai.js | pending |
| T-013 | getBestMove(board) 빈 보드 — 중앙 부근(14,14)±2 반환 | REQ-OMOK-013 | T-012 | js/ai.js | pending |
| T-014 | getBestMove() 우선순위 1 — AI 즉시 5목 완성 수 선택 | REQ-OMOK-011 | T-012,T-005,T-006,T-007,T-008 | js/ai.js | pending |
| T-015 | getBestMove() 우선순위 2 — 상대 즉시 5목 차단 | REQ-OMOK-011 | T-014 | js/ai.js | pending |
| T-016 | getBestMove() 우선순위 3 — AI 연속 라인 최대화(4방향 스코어 합산) | REQ-OMOK-011 | T-015 | js/ai.js | pending |
| T-017 | getBestMove() 우선순위 4 — fallback(첫 번째 후보 반환) | REQ-OMOK-011 | T-016 | js/ai.js | pending |
| T-018 | createGameState() 초기 상태 — currentPlayer:'human', isGameOver:false | REQ-OMOK-004 | T-001 | js/board-state.js | pending |
| T-019 | applyHumanMove(state, row, col) — 착수 + 승리 미발생 시 'ai'로 전환 | REQ-OMOK-008 | T-003,T-018 | js/board-state.js | pending |
| T-020 | applyAiMove(state, row, col) — AI 착수 + 승리 미발생 시 'human'으로 전환 | REQ-OMOK-009 | T-019 | js/board-state.js | pending |
| T-021 | isMoveLocked(state) — isGameOver:true이면 true 반환 | REQ-OMOK-017 | T-018 | js/board-state.js | pending |
| T-022 | resetGameState() — 전체 빈칸, currentPlayer:'human', isGameOver:false | REQ-OMOK-018 | T-018,T-021 | js/board-state.js | pending |
| T-023 | index.html — Tailwind CDN, Google Fonts, <script type="module" src="js/main.js"> | NFR-TECH-001 | T-000 | index.html | pending |
| T-024 | DOM 보드 렌더링 — CSS Grid 30×30, 900개 div.cell, data-row/col 속성 | REQ-OMOK-001,REQ-OMOK-002 | T-023,T-001 | js/main.js | pending |
| T-025 | 이벤트 위임 + 돌 렌더 — 컨테이너 click, stone--black/white 클래스 | REQ-OMOK-003,REQ-OMOK-005 | T-024,T-003 | js/main.js | pending |
| T-026 | AI 계산 중 입력 잠금 — isAiThinking 플래그, 비차례 클릭 무시 | REQ-OMOK-010 | T-025,T-019 | js/main.js | pending |
| T-027 | 게임 종료 UI — 승리/패배 메시지, winLine 셀에 cell--winning 클래스 | REQ-OMOK-014,REQ-OMOK-015,REQ-OMOK-019 | T-025,T-021 | js/main.js | pending |
| T-028 | 재시작 버튼 — #btn-restart click → resetGameState() → renderBoard() 재렌더 | REQ-OMOK-018 | T-024,T-022 | js/main.js | pending |
| T-029 | css/style.css — 디자인 토큰, CSS Grid 보드, 돌 원형, cell--winning 골드 강조 | MASTER.md | T-024 | css/style.css | pending |
