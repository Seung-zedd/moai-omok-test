// main.js — DOM 이벤트 연결 (순수 모듈을 가져와 UI와 연결)

import {
  createGameState,
  resetGameState,
  isMoveLocked,
  isValid,
  applyHumanMove,
  applyAiMove,
} from './board-state.js';
import { checkWin } from './win-checker.js';
import { getBestMove } from './ai.js';

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('btn-restart');

let gameState = createGameState();
let isAiThinking = false;

// ── 렌더링 ──────────────────────────────────────────

/** 보드 전체 재렌더링 */
function renderBoard() {
  boardEl.innerHTML = '';
  for (let r = 0; r < 30; r++) {
    for (let c = 0; c < 30; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.row = r;
      cell.dataset.col = c;
      const stone = gameState.board[r][c];
      if (stone === 'human') cell.classList.add('stone--black');
      else if (stone === 'ai') cell.classList.add('stone--white');
      boardEl.appendChild(cell);
    }
  }
}

/** 특정 셀 돌 표시 업데이트 */
function updateCell(row, col, player) {
  const cell = boardEl.querySelector(`[data-row="${row}"][data-col="${col}"]`);
  if (!cell) return;
  cell.classList.remove('stone--black', 'stone--white');
  if (player === 'human') cell.classList.add('stone--black');
  else if (player === 'ai') cell.classList.add('stone--white');
}

/** 승리 처리: 상태 잠금, 상태 메시지, 승리 라인 표시 */
function finishGame(winner, winLine) {
  gameState = { ...gameState, isGameOver: true, winner };
  statusEl.textContent = winner === 'human' ? '당신이 이겼습니다!' : 'AI가 이겼습니다.';
  for (const { row, col } of winLine) {
    const cell = boardEl.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (cell) cell.classList.add('cell--winning');
  }
}

// ── AI 착수 ──────────────────────────────────────────

function doAiMove() {
  isAiThinking = true;
  setTimeout(() => {
    try {
      const { row, col } = getBestMove(gameState.board);
      gameState = applyAiMove(gameState, row, col);
      updateCell(row, col, 'ai');
      const { won, winLine } = checkWin(gameState.board, row, col, 'ai');
      if (won) {
        finishGame('ai', winLine);
      }
    } finally {
      isAiThinking = false;
    }
  }, 50);
}

// ── 이벤트 핸들러 ──────────────────────────────────────

boardEl.addEventListener('click', (e) => {
  const cell = e.target.closest('.cell');
  if (!cell) return;
  if (isAiThinking || isMoveLocked(gameState) || gameState.currentPlayer !== 'human') return;

  const row = parseInt(cell.dataset.row, 10);
  const col = parseInt(cell.dataset.col, 10);
  if (!isValid(gameState.board, row, col)) return;

  gameState = applyHumanMove(gameState, row, col);
  updateCell(row, col, 'human');

  const { won, winLine } = checkWin(gameState.board, row, col, 'human');
  if (won) {
    finishGame('human', winLine);
    return;
  }

  // 인간 착수 후 AI 차례
  if (!isMoveLocked(gameState)) {
    doAiMove();
  }
});

restartBtn.addEventListener('click', () => {
  gameState = resetGameState();
  isAiThinking = false;
  statusEl.textContent = '';
  renderBoard();
});

// ── 초기 실행 ──────────────────────────────────────────
renderBoard();
