// board-state.js — 순수 보드 상태 (DOM 의존성 없음)

const BOARD_SIZE = 30;

// @MX:ANCHOR: [AUTO] 게임 전체에서 사용되는 보드 생성 함수
// @MX:REASON: main.js, 테스트, resetGameState 등 다수 호출
export function createBoard() {
  return Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
}

// @MX:ANCHOR: [AUTO] 게임 상태 초기화 — 모든 초기 상태 구조 정의
// @MX:REASON: resetGameState, main.js 초기화에서 참조
export function createGameState() {
  return {
    board: createBoard(),
    currentPlayer: 'human',
    isGameOver: false,
    winner: null,
    winLine: [],
  };
}

export function isValid(board, row, col) {
  return (
    row >= 0 &&
    row < BOARD_SIZE &&
    col >= 0 &&
    col < BOARD_SIZE &&
    board[row][col] === null
  );
}

export function placeStone(board, row, col, player) {
  if (!isValid(board, row, col)) return null;
  // 불변성: 새 보드 배열 반환
  const next = board.map(r => [...r]);
  next[row][col] = player;
  return next;
}

export function isMoveLocked(state) {
  return state.isGameOver;
}

export function applyHumanMove(state, row, col) {
  const board = placeStone(state.board, row, col, 'human');
  if (!board) return state;
  return { ...state, board, currentPlayer: 'ai' };
}

export function applyAiMove(state, row, col) {
  const board = placeStone(state.board, row, col, 'ai');
  if (!board) return state;
  return { ...state, board, currentPlayer: 'human' };
}

export function resetGameState() {
  return createGameState();
}
