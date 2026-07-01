import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  createBoard,
  createGameState,
  isValid,
  placeStone,
  isMoveLocked,
  applyHumanMove,
  applyAiMove,
  resetGameState,
} from '../js/board-state.js';

describe('createBoard()', () => {
  it('30×30 배열 반환, 모든 셀이 null', () => {
    const board = createBoard();
    assert.equal(board.length, 30);
    assert.equal(board[0].length, 30);
    assert.equal(board[0][0], null);
    assert.equal(board[29][29], null);
  });
});

describe('createGameState()', () => {
  it('초기 상태: currentPlayer=human, isGameOver=false, winner=null, winLine=[], board=30×30 null', () => {
    const state = createGameState();
    assert.equal(state.currentPlayer, 'human');
    assert.equal(state.isGameOver, false);
    assert.equal(state.winner, null);
    assert.deepEqual(state.winLine, []);
    assert.equal(state.board.length, 30);
    assert.equal(state.board[0].length, 30);
    assert.equal(state.board[0][0], null);
  });
});

describe('isValid()', () => {
  it('빈 셀(10,10)에 대해 true 반환', () => {
    const board = createBoard();
    assert.equal(isValid(board, 10, 10), true);
  });

  it('row<0 이면 false', () => {
    const board = createBoard();
    assert.equal(isValid(board, -1, 10), false);
  });

  it('row>=30 이면 false', () => {
    const board = createBoard();
    assert.equal(isValid(board, 30, 10), false);
  });

  it('col<0 이면 false', () => {
    const board = createBoard();
    assert.equal(isValid(board, 10, -1), false);
  });

  it('col>=30 이면 false', () => {
    const board = createBoard();
    assert.equal(isValid(board, 10, 30), false);
  });

  it('이미 점유된 셀이면 false', () => {
    const board = createBoard();
    const nextBoard = placeStone(board, 10, 10, 'human');
    assert.equal(isValid(nextBoard, 10, 10), false);
  });
});

describe('placeStone()', () => {
  it('새 보드에 [10][10] === "human" 반환', () => {
    const board = createBoard();
    const nextBoard = placeStone(board, 10, 10, 'human');
    assert.equal(nextBoard[10][10], 'human');
  });

  it('원본 보드 불변 (immutable)', () => {
    const board = createBoard();
    placeStone(board, 10, 10, 'human');
    assert.equal(board[10][10], null);
  });

  it('잘못된 좌표이면 null 반환', () => {
    const board = createBoard();
    assert.equal(placeStone(board, -1, 10, 'human'), null);
    assert.equal(placeStone(board, 30, 10, 'human'), null);
  });
});

describe('applyHumanMove()', () => {
  it('board[5][5]==="human" 이고 currentPlayer==="ai"', () => {
    const state = createGameState();
    const next = applyHumanMove(state, 5, 5);
    assert.equal(next.board[5][5], 'human');
    assert.equal(next.currentPlayer, 'ai');
  });
});

describe('applyAiMove()', () => {
  it('board[5][5]==="ai" 이고 currentPlayer==="human"', () => {
    const state = createGameState();
    const next = applyAiMove(state, 5, 5);
    assert.equal(next.board[5][5], 'ai');
    assert.equal(next.currentPlayer, 'human');
  });
});

describe('isMoveLocked()', () => {
  it('초기 상태에서 false 반환', () => {
    const state = createGameState();
    assert.equal(isMoveLocked(state), false);
  });

  it('isGameOver=true 이면 true 반환', () => {
    const state = { ...createGameState(), isGameOver: true };
    assert.equal(isMoveLocked(state), true);
  });
});

describe('resetGameState()', () => {
  it('모든 셀 null인 새 상태, currentPlayer==="human"', () => {
    const state = resetGameState();
    assert.equal(state.currentPlayer, 'human');
    assert.equal(state.isGameOver, false);
    assert.equal(state.board[0][0], null);
    assert.equal(state.board[29][29], null);
  });
});
