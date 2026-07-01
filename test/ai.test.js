import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getCandidates, getBestMove } from '../js/ai.js';
import { createBoard, placeStone } from '../js/board-state.js';

// 여러 돌 배치 헬퍼
function placeMany(board, positions, player) {
  let b = board;
  for (const [r, c] of positions) {
    b = placeStone(b, r, c, player);
  }
  return b;
}

describe('getCandidates()', () => {
  it('빈 보드 → 빈 배열 반환', () => {
    const board = createBoard();
    const result = getCandidates(board);
    assert.equal(result.length, 0);
  });

  it('(15,15)에 돌 하나 → 인접 셀 포함, 먼 셀(15,18) 미포함', () => {
    let board = createBoard();
    board = placeStone(board, 15, 15, 'human');
    const candidates = getCandidates(board);
    assert.ok(candidates.length > 0);
    // 인접 셀 포함 확인
    const hasNear = candidates.some(c => c.row === 15 && c.col === 16);
    assert.ok(hasNear, '(15,16)이 후보에 포함되어야 함');
    const hasNear2 = candidates.some(c => c.row === 14 && c.col === 15);
    assert.ok(hasNear2, '(14,15)이 후보에 포함되어야 함');
    // 먼 셀 미포함 (NEIGHBOR_RANGE=2이므로 3칸 이상 떨어진 셀 제외)
    const hasFar = candidates.some(c => c.row === 15 && c.col === 18);
    assert.ok(!hasFar, '(15,18)은 후보에 없어야 함');
  });

  it('AC-012: (0,0)과 (29,29)에 돌 → 두 셀의 인접 셀 포함, (15,15)는 미포함', () => {
    let board = createBoard();
    board = placeStone(board, 0, 0, 'human');
    board = placeStone(board, 29, 29, 'ai');
    const candidates = getCandidates(board);
    // (0,0) 근처 포함
    const nearTopLeft = candidates.some(c => c.row === 0 && c.col === 1);
    assert.ok(nearTopLeft, '(0,1)이 후보에 포함되어야 함');
    // (29,29) 근처 포함
    const nearBottomRight = candidates.some(c => c.row === 29 && c.col === 28);
    assert.ok(nearBottomRight, '(29,28)이 후보에 포함되어야 함');
    // 중간(15,15)은 포함 안됨
    const hasCenter = candidates.some(c => c.row === 15 && c.col === 15);
    assert.ok(!hasCenter, '(15,15)는 후보에 없어야 함');
  });
});

describe('getBestMove()', () => {
  it('빈 보드 → 중앙 근처(12~17) 반환', () => {
    const board = createBoard();
    const move = getBestMove(board);
    assert.ok(move.row >= 12 && move.row <= 17, `row ${move.row} 중앙 범위 벗어남`);
    assert.ok(move.col >= 12 && move.col <= 17, `col ${move.col} 중앙 범위 벗어남`);
  });

  it('AC-011a: AI 4연속 → 즉시 승리 착수 반환', () => {
    let board = createBoard();
    // AI 4연속: (10,10)~(10,13)
    board = placeMany(board, [[10,10],[10,11],[10,12],[10,13]], 'ai');
    // 왼쪽 (10,9)는 인간이 점유 → 오른쪽 (10,14)만 승리 가능
    board = placeStone(board, 10, 9, 'human');
    const move = getBestMove(board);
    assert.deepEqual(move, { row: 10, col: 14 });
  });

  it('AC-011b: 인간 4연속 → 블록 착수 반환', () => {
    let board = createBoard();
    // 인간 4연속: (5,5)~(5,8)
    board = placeMany(board, [[5,5],[5,6],[5,7],[5,8]], 'human');
    // AI가 (5,4)를 이미 점유 → 왼쪽 차단 불필요, (5,9)만 차단 필요
    board = placeStone(board, 5, 4, 'ai');
    const move = getBestMove(board);
    assert.deepEqual(move, { row: 5, col: 9 });
  });

  it('AC-011d: 일반 보드 → getCandidates 내 유효 셀 반환 (null 아님, 점유 아님)', () => {
    let board = createBoard();
    board = placeMany(board, [[14,14],[14,15],[15,14]], 'human');
    const move = getBestMove(board);
    assert.ok(move !== null, 'null 반환 금지');
    assert.ok(move.row >= 0 && move.row < 30, 'row 범위 벗어남');
    assert.ok(move.col >= 0 && move.col < 30, 'col 범위 벗어남');
    assert.equal(board[move.row][move.col], null, '이미 점유된 셀에 착수 불가');
  });
});
