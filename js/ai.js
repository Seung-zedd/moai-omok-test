// ai.js — AI 휴리스틱 (근접 후보 + 4단계 우선순위)

import { checkWin } from './win-checker.js';

const BOARD_SIZE = 30;
const NEIGHBOR_RANGE = 2; // 기존 돌 주변 2칸 이내를 후보로 사용
const DIRECTIONS = [[0,1],[1,0],[1,1],[1,-1]];

/**
 * 기존 돌 주변 NEIGHBOR_RANGE 이내의 빈 셀을 후보로 반환.
 * 빈 보드이면 빈 배열 반환.
 */
// @MX:ANCHOR: [AUTO] AI 착수 후보 생성 — getBestMove, 테스트에서 직접 참조
// @MX:REASON: fan_in >= 3 (getBestMove 내부, 테스트 파일 2곳)
export function getCandidates(board) {
  const seen = new Set();
  const result = [];
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] === null) continue;
      for (let dr = -NEIGHBOR_RANGE; dr <= NEIGHBOR_RANGE; dr++) {
        for (let dc = -NEIGHBOR_RANGE; dc <= NEIGHBOR_RANGE; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          const key = `${nr},${nc}`;
          if (
            nr >= 0 && nr < BOARD_SIZE &&
            nc >= 0 && nc < BOARD_SIZE &&
            board[nr][nc] === null &&
            !seen.has(key)
          ) {
            seen.add(key);
            result.push({ row: nr, col: nc });
          }
        }
      }
    }
  }
  return result;
}

/** 시뮬레이션용: board에 (row,col)에 player 돌을 놓은 새 보드 반환 */
function simulate(board, row, col, player) {
  const next = board.map(r => [...r]);
  next[row][col] = player;
  return next;
}

/** 한 방향으로 연속 돌 수 (양방향 합산, 자신 포함) */
function countLine(board, row, col, player, dr, dc) {
  let count = 0;
  let r = row + dr;
  let c = col + dc;
  while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
    count++;
    r += dr;
    c += dc;
  }
  r = row - dr;
  c = col - dc;
  while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
    count++;
    r -= dr;
    c -= dc;
  }
  return count + 1; // 자신 포함
}

/** AI 공격 점수: 4방향 최대 연속 길이 합산 */
function scoreAttack(board, row, col, player) {
  const sim = simulate(board, row, col, player);
  let total = 0;
  for (const [dr, dc] of DIRECTIONS) {
    total += countLine(sim, row, col, player, dr, dc);
  }
  return total;
}

/**
 * 우선순위:
 * 1. AI 즉시 승리 착수
 * 2. 인간 즉시 승리 차단
 * 3. 공격 점수 최고 착수
 * 4. 폴백: 첫 번째 후보 (또는 중앙)
 */
export function getBestMove(board) {
  const candidates = getCandidates(board);

  // 빈 보드: 중앙
  if (candidates.length === 0) {
    return { row: 14, col: 14 };
  }

  // 우선순위 1: AI 즉시 승리
  for (const { row, col } of candidates) {
    const sim = simulate(board, row, col, 'ai');
    if (checkWin(sim, row, col, 'ai').won) return { row, col };
  }

  // 우선순위 2: 인간 즉시 승리 차단
  for (const { row, col } of candidates) {
    const sim = simulate(board, row, col, 'human');
    if (checkWin(sim, row, col, 'human').won) return { row, col };
  }

  // 우선순위 3: 공격 점수 최고
  let best = null;
  let bestScore = -1;
  for (const { row, col } of candidates) {
    const score = scoreAttack(board, row, col, 'ai');
    if (score > bestScore) {
      bestScore = score;
      best = { row, col };
    }
  }
  if (best) return best;

  // 우선순위 4: 폴백
  return candidates[0];
}
