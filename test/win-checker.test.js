import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { checkWin } from '../js/win-checker.js';
import { createBoard, placeStone } from '../js/board-state.js';

// 여러 돌을 순서대로 놓는 헬퍼
function placeMany(board, positions, player) {
  let b = board;
  for (const [r, c] of positions) {
    b = placeStone(b, r, c, player);
  }
  return b;
}

describe('checkWin()', () => {
  it('빈 보드: checkWin(0,0,"human") → { won: false, winLine: [] }', () => {
    const board = createBoard();
    const result = checkWin(board, 0, 0, 'human');
    assert.equal(result.won, false);
    assert.deepEqual(result.winLine, []);
  });

  it('가로 5연속: (5,5)~(5,9) → won:true, winLine.length>=5', () => {
    let board = createBoard();
    board = placeMany(board, [[5,5],[5,6],[5,7],[5,8],[5,9]], 'human');
    const result = checkWin(board, 5, 9, 'human');
    assert.equal(result.won, true);
    assert.ok(result.winLine.length >= 5);
  });

  it('세로 5연속: (0,0)~(4,0) → won:true', () => {
    let board = createBoard();
    board = placeMany(board, [[0,0],[1,0],[2,0],[3,0],[4,0]], 'human');
    const result = checkWin(board, 4, 0, 'human');
    assert.equal(result.won, true);
  });

  it('대각선 ↘: (2,2)~(6,6) → won:true', () => {
    let board = createBoard();
    board = placeMany(board, [[2,2],[3,3],[4,4],[5,5],[6,6]], 'human');
    const result = checkWin(board, 6, 6, 'human');
    assert.equal(result.won, true);
  });

  it('대각선 ↙: (2,8)~(6,4) → won:true', () => {
    let board = createBoard();
    board = placeMany(board, [[2,8],[3,7],[4,6],[5,5],[6,4]], 'human');
    const result = checkWin(board, 6, 4, 'human');
    assert.equal(result.won, true);
  });

  it('4연속만이면 won:false', () => {
    let board = createBoard();
    board = placeMany(board, [[5,5],[5,6],[5,7],[5,8]], 'human');
    const result = checkWin(board, 5, 8, 'human');
    assert.equal(result.won, false);
  });

  it('6연속(오버라인): won:true (5개 이상이면 통과)', () => {
    let board = createBoard();
    board = placeMany(board, [[5,0],[5,1],[5,2],[5,3],[5,4],[5,5]], 'human');
    const result = checkWin(board, 5, 5, 'human');
    assert.equal(result.won, true);
  });

  it('엣지 안전: (0,0)~(0,4) 가로 → won:true, 범위 오류 없음', () => {
    let board = createBoard();
    board = placeMany(board, [[0,0],[0,1],[0,2],[0,3],[0,4]], 'human');
    const result = checkWin(board, 0, 4, 'human');
    assert.equal(result.won, true);
  });

  it('코너 (0,0): 세로 5개 → won:true', () => {
    let board = createBoard();
    board = placeMany(board, [[0,0],[1,0],[2,0],[3,0],[4,0]], 'human');
    const result = checkWin(board, 4, 0, 'human');
    assert.equal(result.won, true);
  });

  it('AC-019 winLine 순서: (7,3)~(7,7) → winLine 정확한 순서', () => {
    let board = createBoard();
    board = placeMany(board, [[7,3],[7,4],[7,5],[7,6],[7,7]], 'human');
    const result = checkWin(board, 7, 7, 'human');
    assert.equal(result.won, true);
    assert.deepEqual(result.winLine, [
      { row: 7, col: 3 },
      { row: 7, col: 4 },
      { row: 7, col: 5 },
      { row: 7, col: 6 },
      { row: 7, col: 7 },
    ]);
  });
});
