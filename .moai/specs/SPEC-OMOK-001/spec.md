---
id: SPEC-OMOK-001
version: 0.1.1
status: completed
created: 2026-06-30
updated: 2026-07-01
author: icarus02099@gmail.com
priority: high
issue_number: null
---

# SPEC-OMOK-001: Core Omok Game (Single-player vs AI)

## HISTORY

- 2026-06-30 (v0.1.1): REQ-OMOK-019 추가 — 승패 확정 시 승리 라인(5목 이상)을 구성하는 셀 좌표를 승리 방향 순서대로 노출. REQ-OMOK-016(마지막 착수 기준 4방향 검사)을 확장하며, SPEC-OMOK-UI-001 REQ-UI-012(승리 라인 골드 강조)를 지원하기 위함.
- 2026-06-30 (v0.1.0): 최초 작성. 브라우저 싱글 플레이 오목(사람 흑 vs 컴퓨터 백) MVP의 EARS 요구사항 정의. 30×30 보드, 5목 승리, 자유 규칙, 근접 후보 휴리스틱 AI, 마지막 착수 기준 4방향 승패 판정 포함.

---

## Overview (개요)

브라우저에서 즉시 실행 가능한 싱글 플레이 오목 게임의 핵심(MVP)을 정의한다.
사람(흑돌, 선공)이 컴퓨터 AI(백돌)와 대국하며, 먼저 5목을 완성하는 쪽이 승리한다.

- 보드: 30×30 격자 (사용자 지정 대형 보드. 표준 오목은 15×15이나 본 프로젝트는 30×30 사용)
- 승리 조건: 가로/세로/대각선(2종) 중 한 방향으로 5개 이상 연속 (자유 규칙 — 장목/6목 이상도 승리로 인정)
- 기술: Vanilla HTML/CSS/JS, ES Modules, 프레임워크·빌드 도구·외부 의존성 없음, DOM Grid 렌더링 권장
- 규칙: 자유 규칙(free rule) — 금수(3-3, 4-4, 장목) 판정 없음

이 문서는 WHAT(무엇을)과 WHY(왜)에 집중하며, HOW(함수/클래스/API 구조)는 Run 단계에서 결정한다.

---

## Glossary (용어)

- `cell`: 보드의 한 칸. `(row, col)`로 식별하며 `0 <= row < 30`, `0 <= col < 30`.
- `stone`: 착수된 돌. 흑돌(human) 또는 백돌(AI).
- `last placed stone`: 가장 최근에 보드에 놓인 돌. 승패 판정의 기준점.
- `candidate cell`: AI가 평가 대상으로 삼는 빈칸. 기존 돌의 근접 범위(neighborhood) 내에 위치.
- `5-in-a-row` / `5목`: 한 방향으로 같은 색 돌이 5개 이상 연속한 상태.
- `game-over state`: 승리 또는 패배가 확정되어 더 이상 착수를 받지 않는 상태.

---

## Requirements (EARS)

### A. 보드 초기화 및 렌더링 (Board Init & Render)

**REQ-OMOK-001** (Ubiquitous)
The system **shall** 30개 행 × 30개 열(총 900칸)의 정사각 격자 보드를 화면에 렌더링한다.

**REQ-OMOK-002** (Event-Driven)
**When** 게임이 시작되거나 초기화되면, the system **shall** 모든 900칸을 빈칸 상태로 설정하고 빈 보드를 렌더링한다.

**REQ-OMOK-003** (Event-Driven)
**When** 특정 칸에 돌이 착수되면, the system **shall** 해당 칸을 흑돌(human) 또는 백돌(AI)로 시각적으로 갱신하여 렌더링한다.

### B. 돌 착수 및 유효성 (Stone Placement & Validity)

**REQ-OMOK-004** (Ubiquitous)
The system **shall** 사람을 흑돌로 지정하고 첫 수를 사람이 두도록 한다(사람 선공).

**REQ-OMOK-005** (Event-Driven)
**When** 사람의 차례에 사람이 빈칸을 선택하면, the system **shall** 해당 칸에 흑돌을 착수하고 보드 상태를 갱신한다.

**REQ-OMOK-006** (Unwanted Behavior)
**If** 사람이 이미 돌이 놓인 칸(occupied cell)을 선택하면, **then** the system **shall** 착수를 거부하고 보드 상태와 차례를 변경하지 않는다.

**REQ-OMOK-007** (Unwanted Behavior)
**If** 선택된 좌표가 보드 범위를 벗어나면(`row < 0` 또는 `row >= 30` 또는 `col < 0` 또는 `col >= 30`), **then** the system **shall** 착수를 거부하고 보드 상태와 차례를 변경하지 않는다.

### C. 턴 관리 (Turn Management)

**REQ-OMOK-008** (Event-Driven)
**When** 사람이 유효한 착수를 완료하고 그 수로 게임이 종료되지 않았으면, the system **shall** 차례를 컴퓨터(AI)로 넘기고 AI의 수를 진행한다.

**REQ-OMOK-009** (Event-Driven)
**When** AI가 유효한 착수를 완료하고 그 수로 게임이 종료되지 않았으면, the system **shall** 차례를 사람으로 넘긴다.

**REQ-OMOK-010** (State-Driven, Unwanted Behavior)
**While** 사람의 차례가 아니거나 AI가 수를 계산 중인 동안, **if** 사람이 칸을 선택하면, **then** the system **shall** 그 입력을 무시하고 보드 상태를 변경하지 않는다.

### D. AI 수 생성 (AI Move Generation)

**REQ-OMOK-011** (Event-Driven)
**When** AI의 차례가 되면, the system **shall** 다음 우선순위에 따라 백돌의 착수 위치를 선택한다:

1. AI가 즉시 5목을 만들 수 있는 수가 있으면 그 수를 둔다.
2. 그렇지 않고 상대(사람)가 다음 수로 즉시 5목을 만들 수 있으면 그 위치를 막는다.
3. 그렇지 않으면 AI 자신의 연속 라인을 늘리는(공격) 위치를 선택한다.
4. 위 모두 해당하지 않으면 기존 돌 근처의 합리적인 빈칸을 선택한다.

**REQ-OMOK-012** (Ubiquitous)
The system **shall** AI 수 선택 시 기존에 착수된 돌의 근접 범위(neighborhood) 내 빈칸(candidate cells)만 평가하며, 900칸 전체를 완전 탐색하지 않는다.

**REQ-OMOK-013** (Event-Driven)
**When** 보드에 돌이 하나도 없는 상태에서 AI가 첫 수를 두어야 하면, the system **shall** 합리적인 빈칸(예: 보드 중앙 부근)에 착수한다.

### E. 승패 판정 (Win / Lose Detection)

**REQ-OMOK-014** (Event-Driven)
**When** 사람의 착수로 흑돌이 한 방향(가로/세로/대각선↘/대각선↙)으로 5개 이상 연속되면, the system **shall** 게임을 "승리(victory)" 상태로 전환하고 승리 결과를 표시한다.

**REQ-OMOK-015** (Event-Driven)
**When** AI의 착수로 백돌이 한 방향(가로/세로/대각선↘/대각선↙)으로 5개 이상 연속되면, the system **shall** 게임을 "패배(defeat)" 상태로 전환하고 패배 결과를 표시한다.

**REQ-OMOK-016** (Ubiquitous)
The system **shall** 승패 판정 시 마지막 착수 위치(last placed stone)를 기준으로 4방향(가로, 세로, 대각선↘, 대각선↙)의 연속 개수만 검사하며, 보드 전체를 스캔하지 않는다.

**REQ-OMOK-019** (Event-Driven)
**When** 사람 또는 AI의 착수로 한 방향(가로/세로/대각선↘/대각선↙)으로 5개 이상 연속이 완성되어 승패가 확정되면, the system **shall** 그 승리 라인(winning line)을 구성하는 5개 이상 셀의 좌표를 승리 방향을 따라 시작점부터 끝점까지 순서대로(ordered, start..end) 노출하여, 표현(presentation) 계층이 해당 라인을 강조 표시할 수 있도록 한다.

> REQ-OMOK-019는 REQ-OMOK-016의 "마지막 착수 기준 4방향 검사"를 **확장**한다 — 승리 방향은 이미 검사 과정에서 식별되므로, 그 방향의 연속 셀들을 별도 재계산 없이 좌표로 **반환/노출**하는 것이 본 요구사항의 핵심이다. 이 요구사항은 SPEC-OMOK-UI-001의 **REQ-UI-012**(승리 5목 라인 골드 강조)를 지원하기 위해 추가되었다.

### F. 게임 종료 상태 잠금 및 재시작 (Game-Over Lock & Restart)

**REQ-OMOK-017** (Unwanted Behavior)
**If** 게임이 종료 상태(game-over: 승리 또는 패배)인데 사람 또는 AI의 착수가 시도되면, **then** the system **shall** 해당 착수를 거부하고 보드 상태를 변경하지 않는다.

**REQ-OMOK-018** (Event-Driven)
**When** 사용자가 "새 게임 시작(restart)"을 실행하면, the system **shall** 보드의 모든 칸을 빈칸으로 초기화하고, 게임 상태를 진행 중으로 되돌리며, 차례를 사람(흑돌)으로 설정한다.

---

## Non-Functional Constraints (비기능 제약)

- **NFR-PERF-001**: 승패 판정은 마지막 착수 위치 기준 4방향만 검사하여 착수당 상수 시간에 가깝게 처리한다(REQ-OMOK-016 구현 근거).
- **NFR-PERF-002**: AI는 근접 후보 칸만 평가하여 900칸 보드에서도 한 수 계산이 사용자 체감상 즉각적이어야 한다(REQ-OMOK-012 구현 근거).
- **NFR-TECH-001**: 외부 라이브러리·빌드 도구·트랜스파일러를 사용하지 않는다(Vanilla HTML/CSS/JS, ES Modules).
- **NFR-COMPAT-001**: 최신 Chrome / Firefox / Safari / Edge(ES2015+)에서 동작한다.
- **NFR-RULE-001**: 자유 규칙(free rule)을 적용한다 — 금수(3-3, 4-4, 장목) 판정을 수행하지 않으며, 6목 이상 장목도 승리로 인정한다.

---

## Exclusions (What NOT to Build)

다음 항목은 본 SPEC의 범위에서 **명시적으로 제외**한다. 구현하지 않는다.

- **온라인/네트워크 멀티플레이어 및 매칭**: 사람 vs 사람 온라인 대국, 매치메이킹 없음.
- **렌주 규칙 및 금수 판정**: 3-3, 4-4, 장목(overline) 금지 로직 없음 (자유 규칙만 사용).
- **무르기(undo) / 기보 저장·불러오기 / 리플레이**: 수 되돌리기, 게임 기록 저장/로드, 재생 없음.
- **타이머 / 점수판 / 전적 기록**: 제한 시간, 점수 집계, 승패 누적 통계 없음.
- **무승부(draw) 규칙**: 보드 가득 참 등에 따른 무승부 판정 없음(게임은 어느 한쪽이 5목을 만들 때까지 계속).
- **계정/로그인 / 백엔드 서버 / 데이터베이스**: 인증, 서버, 영속 저장소 없음.
- **AI 난이도 선택**: 다단계 난이도(쉬움/보통/어려움) UI·로직 없음 (단일 휴리스틱만).
- **전체 보드 완전 탐색 / 미니맥스·알파베타 탐색 AI**: 근접 후보 휴리스틱만 사용(성능 제약).

---

## Traceability (추적성)

| 카테고리 | 요구사항 ID | 수용 기준(acceptance.md) |
|---------|------------|--------------------------|
| 보드 초기화/렌더링 | REQ-OMOK-001 ~ 003 | AC-001 ~ AC-003 |
| 돌 착수/유효성 | REQ-OMOK-004 ~ 007 | AC-004 ~ AC-007 |
| 턴 관리 | REQ-OMOK-008 ~ 010 | AC-008 ~ AC-010 |
| AI 수 생성 | REQ-OMOK-011 ~ 013 | AC-011 ~ AC-013 |
| 승패 판정 | REQ-OMOK-014 ~ 016, 019 | AC-014 ~ AC-016, AC-019 |
| 종료 잠금/재시작 | REQ-OMOK-017 ~ 018 | AC-017 ~ AC-018 |
