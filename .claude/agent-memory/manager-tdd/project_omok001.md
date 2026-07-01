---
name: project-omok001
description: SPEC-OMOK-001 Vanilla JS 오목 게임 TDD 구현 — node:test 기반, 33개 테스트 전부 통과
metadata:
  type: project
---

SPEC-OMOK-001: 30×30 바닐라 JS 오목 게임(인간 vs AI) TDD 완료.

**Why:** moai-omok-test 프로젝트의 최초 구현 요청. 순수 JS, 외부 npm 패키지 금지, `node --test` 사용.

**How to apply:** 이 프로젝트에 기능 추가 시 동일한 테스트 파일 구조와 ES Module 패턴 유지.

## 테스트 결과 (2026-07-01)
- board-state: 16/16 pass
- win-checker: 10/10 pass
- ai: 7/7 pass
- 합계: 33/33 pass

## 주요 구현 결정

### AC-011a/b 테스트 설계 주의사항
AI 4연속 또는 인간 4연속 시나리오에서 양쪽 끝 모두 승리/차단 가능한 경우,
getCandidates가 좌→우 순서로 반환하므로 왼쪽 셀을 먼저 선택함.
테스트에서 특정 셀을 기대값으로 쓸 경우 반대쪽 끝을 다른 돌로 막아야 유일한 정답이 됨.
- AC-011a: 왼쪽 (10,9)에 human 돌 배치 → AI 승리 착수가 (10,14)만 가능
- AC-011b: 왼쪽 (5,4)에 AI 돌 배치 → 인간 차단이 (5,9)만 필요

### win-checker collectLine 설계
음수 방향 탐색 후 reverse() → 양수 방향 이어붙이기로 winLine을 start→end 순서 보장.
AC-019 요구사항(winLine 정확한 순서) 충족.

### getCandidates NEIGHBOR_RANGE=2
기존 돌 주변 2칸 이내 빈 셀만 후보로. 빈 보드면 빈 배열 반환 → getBestMove에서 중앙(14,14) 폴백.
