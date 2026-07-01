// win-checker.js — 승패 판정 (마지막 착수 기준 4방향, winLine 좌표 반환)

const BOARD_SIZE = 30;
// 4방향: 가로, 세로, 대각선↘, 대각선↙
const DIRECTIONS = [
  [0, 1],   // 가로
  [1, 0],   // 세로
  [1, 1],   // 대각선 ↘
  [1, -1],  // 대각선 ↙
];

// @MX:ANCHOR: [AUTO] 승리 판정의 핵심 진입점 — main.js, ai.js 양쪽에서 호출
// @MX:REASON: fan_in >= 3 (main.js 인간/AI 착수 후, ai.js 시뮬레이션 내)
export function checkWin(board, row, col, player) {
  for (const [dr, dc] of DIRECTIONS) {
    const cells = collectLine(board, row, col, player, dr, dc);
    if (cells.length >= 5) {
      return { won: true, winLine: cells };
    }
  }
  return { won: false, winLine: [] };
}

/**
 * 해당 방향으로 연속된 같은 플레이어 돌 셀 목록 반환 (start→end 순서).
 * 음수 방향부터 수집 후 reverse → 양수 방향 이어붙이기.
 */
function collectLine(board, row, col, player, dr, dc) {
  // 음수 방향 탐색
  const neg = [];
  let r = row - dr;
  let c = col - dc;
  while (
    r >= 0 && r < BOARD_SIZE &&
    c >= 0 && c < BOARD_SIZE &&
    board[r][c] === player
  ) {
    neg.push({ row: r, col: c });
    r -= dr;
    c -= dc;
  }
  neg.reverse(); // start→ 방향으로 정렬

  // 현재 셀 + 양수 방향 탐색
  const pos = [{ row, col }];
  r = row + dr;
  c = col + dc;
  while (
    r >= 0 && r < BOARD_SIZE &&
    c >= 0 && c < BOARD_SIZE &&
    board[r][c] === player
  ) {
    pos.push({ row: r, col: c });
    r += dr;
    c += dc;
  }

  return [...neg, ...pos];
}
