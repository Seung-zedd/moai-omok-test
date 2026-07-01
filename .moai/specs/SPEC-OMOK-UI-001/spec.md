---
id: SPEC-OMOK-UI-001
version: 0.1.0
status: draft
created: 2026-06-30
updated: 2026-06-30
author: icarus02099@gmail.com
priority: high
issue_number: null
---

# SPEC-OMOK-UI-001: Omok UI / Layout / Visual Design

## HISTORY

- 2026-06-30 (v0.1.0): 최초 작성. 브라우저 싱글 플레이 오목 게임의 **표현(presentation) 계층** EARS 요구사항 정의. Tailwind Play CDN(무빌드) + 디자인 토큰("Classic Black + Gold", Exaggerated Minimalism) 적용. 페이지 레이아웃, 30×30 CSS Grid 보드, 돌·상태·승리 라인 시각화, 상호작용 피드백, 접근성, 반응형 범위. 게임 로직은 SPEC-OMOK-001에 위임(중복 정의 없음).

---

## Overview (개요)

본 SPEC은 브라우저 오목 게임이 **어떻게 보이고(LOOK) 어떻게 배치되는가(LAYOUT)** 만을 정의한다.
즉 표현(presentation) 계층 — 페이지 구조, 보드 렌더링, 돌·상태·승리 라인의 시각화, 상호작용 피드백, 접근성, 반응형 — 에 집중한다.

이 문서는 WHAT(무엇을 보여줄지)과 WHY(왜 그렇게)에 집중하며, HOW(구체 마크업/CSS 파일, 함수·컴포넌트 구조)는 Run 단계에서 결정한다.

### 의존성: SPEC-OMOK-001 (코어 게임 로직)

[HARD] 본 SPEC은 **SPEC-OMOK-001 (Core Omok Game)에 의존**한다.

- SPEC-OMOK-001이 소유하는 것: 보드 상태(30×30), 착수 유효성, 턴 관리, AI 수 생성, 승패 판정 알고리즘, 재시작 로직.
- 본 SPEC이 소유하는 것: 위 로직이 노출하는 상태(현재 차례 / 보드 상태 / 게임 종료(승리·패배) / 승리 5목 라인)를 **화면에 표시·배치하는 방식**.
- 본 SPEC은 게임 규칙·AI·승패 계산을 **재정의하거나 중복하지 않는다.** 관련 요구사항은 모두 SPEC-OMOK-001의 REQ-OMOK-001 ~ REQ-OMOK-018을 참조한다.

### 디자인 단일 출처 (Design Source of Truth)

- 디자인 토큰·컴포넌트 규칙의 단일 출처: `.moai/design/design-system/omok/MASTER.md`
- 기술 결정 출처: `.moai/project/tech.md` (Tailwind Play CDN, 무빌드, DOM Grid)
- 방향: **Classic Black + Gold (Exaggerated Minimalism)** — 전통 보드게임, 우아·정제·고대비.

---

## Glossary (용어)

- `presentation layer` / 표현 계층: 화면 렌더링·레이아웃·시각 스타일. 본 SPEC의 범위.
- `design token` / 디자인 토큰: 색상·서체·간격 등 재사용 시각 상수. (`#171717`, `#D4AF37` 등)
- `board grid`: 보드를 구성하는 30×30 CSS Grid (총 900 cell).
- `stone visual`: 한 칸에 그려지는 돌의 시각 표현. 흑돌(filled) / 백돌(outlined/light).
- `status region` / 상태 영역: 현재 차례 및 승패 결과를 표시하는 화면 영역.
- `winning line` / 승리 라인: 승리를 만든 한 방향 5개 돌의 연속 라인. SPEC-OMOK-001이 판정·노출하고, 본 SPEC이 강조 표시.
- `placement affordance`: 빈칸에 착수가 가능함을 알리는 hover 시각 단서.
- `CTA`: Call To Action. 본 SPEC에서는 "새 게임 시작" 버튼(골드).

---

## Requirements (EARS)

표기 규칙: EARS 키워드(WHEN/WHILE/WHERE/IF/THEN/SHALL), 요구사항 ID, 색상 hex, 서체명, Tailwind 클래스 예시, 코드 식별자는 영어로 유지하고 설명은 한국어로 작성한다.

### A. 페이지 레이아웃 구조 (Page Layout & Structure)

**REQ-UI-001** (Ubiquitous)
The system **shall** 게임 화면을 단일 컬럼(single-column) 중앙 정렬 레이아웃으로 구성하며, 위에서부터 (1) 헤더/제목, (2) 보드 영역, (3) 게임 상태 표시, (4) 컨트롤("새 게임 시작" 버튼) 순서로 배치하고, 콘텐츠를 일정 `max-width` 컨테이너(예: `max-w-3xl mx-auto`)로 감싸 충분한 좌우 여백(whitespace)을 둔다.

**REQ-UI-002** (Ubiquitous)
The system **shall** 페이지 상단 헤더 영역에 게임 제목(예: "오목")을 heading 서체 `Cormorant Garamond`로, Exaggerated Minimalism에 맞는 큰 타이포로 렌더링한다.

### B. CDN 통합 (Tailwind Play CDN + Google Fonts)

**REQ-UI-003** (Ubiquitous)
The system **shall** `index.html`의 `<head>`에 Tailwind Play CDN 스크립트 한 줄(`<script src="https://cdn.tailwindcss.com"></script>`)만으로 Tailwind를 로드하며, 빌드 단계·Node 의존성·번들러·PostCSS를 사용하지 않는다.

**REQ-UI-004** (Ubiquitous)
The system **shall** `index.html`의 `<head>`에서 Google Fonts CDN을 통해 `Cormorant Garamond`와 `Libre Baskerville` 두 서체를 `<link>`로 로드한다.

### C. 디자인 토큰 적용 (Design Token Application)

**REQ-UI-005** (Ubiquitous)
The system **shall** 디자인 토큰 색상 팔레트를 적용한다 — Primary/Text `#171717`(ink black), CTA/Accent `#D4AF37`(gold), Background `#FFFFFF`(white).

**REQ-UI-006** (Ubiquitous)
The system **shall** 제목·헤딩에는 `Cormorant Garamond`를, 본문·상태 텍스트·버튼 라벨에는 `Libre Baskerville`을 적용하며, 전체 콘텐츠를 일관된 `max-width` 컨테이너로 정렬한다.

### D. 보드 렌더링 (Board Rendering)

**REQ-UI-007** (Ubiquitous)
The system **shall** 보드를 CSS Grid 기반 30×30(총 900 cell) 격자로 렌더링하며, 각 cell은 정사각형(square)이고 격자선(grid lines)이 시각적으로 보이도록 한다.

**REQ-UI-008** (State-Driven)
**While** 뷰포트 너비가 변하는 동안, the system **shall** 보드 전체가 가로 스크롤 없이 화면에 들어오도록 보드 크기를 조정하며, 각 cell의 정사각형 비율을 유지한다.

### E. 돌 시각화 (Stone Visuals)

**REQ-UI-009** (Event-Driven)
**When** 특정 cell에 돌이 렌더링되면, the system **shall** 흑돌은 채워진(filled) 진한 원으로, 백돌은 밝은/외곽선(outlined) 원으로 표시하여 색상(hue) 외에 명도·외곽선·그림자 차이로도 흑/백을 구분 가능하게 하고, 돌을 cell 중앙(intersection)에 배치한다.

### F. 턴·상태 표시 (Turn / Status Indicator)

**REQ-UI-010** (State-Driven)
**While** 게임이 진행 중인 동안, the system **shall** 상태 영역에 현재 차례(예: "현재 차례: 흑돌(당신)" / "현재 차례: 백돌(컴퓨터)")를 시각적으로 두드러지게 표시한다.

**REQ-UI-011** (Event-Driven)
**When** 게임이 승리 또는 패배로 종료되면, the system **shall** 상태 영역에 결과 메시지(예: "승리했습니다" / "패배했습니다")를 두드러지게 표시한다.

### G. 승리 라인 강조 (Win Highlight)

**REQ-UI-012** (Event-Driven)
**When** 한쪽이 5목을 완성하여 게임이 종료되면, the system **shall** SPEC-OMOK-001이 노출하는 승리 5목 라인(winning line)을 골드(`#D4AF37`) 강조로 시각적으로 부각한다.

### H. 재시작 컨트롤 (Restart Control)

**REQ-UI-013** (Ubiquitous)
The system **shall** "새 게임 시작" 버튼을 골드(`#D4AF37`) CTA 스타일로 렌더링하고 `cursor: pointer`를 적용하며, hover·focus 시 150–300ms 트랜지션으로 시각적 피드백(예: 명도 변화 또는 미세한 `translateY(-1px)`)을 제공한다.

### I. 상호작용 피드백 (Interaction Feedback)

**REQ-UI-014** (Complex — State + Event)
**While** 사람(흑돌)의 차례인 동안, **when** 사용자가 빈 cell 위에 포인터를 올리면(hover), the system **shall** 해당 cell이 착수 가능함을 나타내는 placement affordance(예: 옅은 골드/그레이 배경 또는 반투명 돌 미리보기)를 표시한다.

**REQ-UI-015** (Unwanted Behavior)
**If** hover 대상 cell이 이미 점유되었거나 사람의 차례가 아니면, **then** the system **shall** placement affordance를 표시하지 않아 잘못된 클릭을 유도하지 않는다.

**REQ-UI-016** (Ubiquitous)
The system **shall** 모든 상태 전환에 150–300ms 트랜지션을 사용하고, 이웃 요소를 밀어내는 layout-shifting hover(인접 요소 위치를 바꾸는 `scale` 변형 등)를 사용하지 않는다.

### J. 접근성 (Accessibility)

**REQ-UI-017** (Event-Driven)
**When** 임의의 상호작용 요소(빈 cell, "새 게임 시작" 버튼)가 키보드 포커스를 받으면, the system **shall** 가시적인 포커스 인디케이터(예: `focus-visible` 골드 ring/outline)를 표시한다.

**REQ-UI-018** (Ubiquitous)
The system **shall** 상태 영역과 "새 게임 시작" 버튼에 접근성 속성을 부여한다 — 상태 영역은 `aria-live="polite"`로 변경을 보조기술에 알리고, 버튼은 명확한 접근성 라벨(`aria-label` 또는 가시 텍스트)을 가진다.

**REQ-UI-019** (Ubiquitous)
The system **shall** 게임 상태(차례·승패·흑/백 돌)를 색상만으로 전달하지 않고 텍스트와 형태(채움/외곽선)를 함께 사용해 전달한다.

**REQ-UI-020** (Ubiquitous)
The system **shall** 모든 본문·상태·버튼 텍스트와 그 배경 간 명도 대비를 최소 4.5:1 이상으로 유지한다(WCAG AA).

**REQ-UI-021** (State-Driven)
**While** 사용자 환경 설정이 `prefers-reduced-motion: reduce`인 동안, the system **shall** 비필수 애니메이션·트랜지션을 비활성화하거나 최소화한다.

**REQ-UI-022** (Ubiquitous)
The system **shall** 아이콘이 필요한 경우 이모지(emoji)가 아닌 인라인 SVG(Heroicons/Lucide 계열)로 렌더링한다.

### K. 반응형 (Responsiveness)

**REQ-UI-023** (Ubiquitous)
The system **shall** 375px / 768px / 1024px / 1440px 너비에서 레이아웃이 깨지지 않고 사용 가능하도록(헤더·보드·상태·컨트롤이 모두 접근 가능) 유지한다.

**REQ-UI-024** (Unwanted Behavior)
**If** 뷰포트가 좁은 모바일 너비(예: 375px)이면, **then** the system **shall** 가로 스크롤(horizontal scroll)이 발생하지 않도록 한다.

---

## Non-Functional Constraints (비기능 제약)

- **NFR-UI-BUILD-001**: 무빌드 유지 — 런타임 의존성은 Tailwind Play CDN `<script>` 1건 + Google Fonts `<link>` 1건뿐이며, 그 외 npm 패키지·번들러·트랜스파일러를 추가하지 않는다(REQ-UI-003/004 근거, tech.md 정합).
- **NFR-UI-CSS-001**: 커스텀 CSS는 Tailwind 유틸리티로 표현이 어려운 부분(보드 격자선, 돌 디테일, `prefers-reduced-motion` 처리)에만 최소한으로 한정한다(MASTER.md 정합).
- **NFR-UI-A11Y-001**: WCAG AA를 준수한다 — 대비 4.5:1(REQ-UI-020), 가시 포커스(REQ-UI-017), 모션 존중(REQ-UI-021), 색상 단독 의존 금지(REQ-UI-019).
- **NFR-UI-CONSISTENCY-001**: 모든 색상·서체·간격 토큰은 `.moai/design/design-system/omok/MASTER.md`를 단일 출처로 따른다(임의 색/서체 도입 금지).

---

## Exclusions (What NOT to Build)

다음 항목은 본 SPEC의 범위에서 **명시적으로 제외**한다. 구현하지 않는다.

- **게임 로직 일체**: 보드 상태 관리, 착수 유효성, 턴 관리, **AI 수 계산**, **승패 판정 알고리즘**, 재시작 로직 — 모두 SPEC-OMOK-001 소유. 본 SPEC은 그 결과를 **표시만** 한다.
- **다크 모드 / 테마 전환**: 라이트/다크 토글, 색상 테마 스위칭 UI 없음.
- **단순 착수·승리 강조를 넘는 애니메이션**: 돌 드롭/승리 라인 강조 외의 화려한 전환·파티클·이징 시퀀스 없음.
- **사운드 / 음악**: 효과음, 배경음 없음.
- **설정 메뉴**: 옵션·환경설정 패널 없음.
- **온라인/멀티플레이어 UI**: 매칭, 상대 목록, 채팅, 관전 UI 없음.
- **점수판 / 타이머 / 전적 UI**: 제한 시간 표시, 점수 집계, 승패 누적 통계 화면 없음.
- **빌드 파이프라인**: Tailwind CLI/PostCSS 빌드, 번들러, 트랜스파일 단계 없음.
- **추가 외부 의존성**: 명시된 CDN 2건(`<script>` Tailwind, `<link>` Google Fonts) 외 npm 패키지·아이콘 폰트·UI 프레임워크 도입 없음.

---

## Traceability (추적성)

| 카테고리 | 요구사항 ID | 수용 기준(acceptance.md) |
|---------|------------|--------------------------|
| 페이지 레이아웃 구조 | REQ-UI-001 ~ 002 | AC-UI-001 ~ AC-UI-002 |
| CDN 통합 | REQ-UI-003 ~ 004 | AC-UI-003 ~ AC-UI-004 |
| 디자인 토큰 적용 | REQ-UI-005 ~ 006 | AC-UI-005 ~ AC-UI-006 |
| 보드 렌더링 | REQ-UI-007 ~ 008 | AC-UI-007 ~ AC-UI-008 |
| 돌 시각화 | REQ-UI-009 | AC-UI-009 |
| 턴·상태 표시 | REQ-UI-010 ~ 011 | AC-UI-010 ~ AC-UI-011 |
| 승리 라인 강조 | REQ-UI-012 | AC-UI-012 |
| 재시작 컨트롤 | REQ-UI-013 | AC-UI-013 |
| 상호작용 피드백 | REQ-UI-014 ~ 016 | AC-UI-014 ~ AC-UI-016 |
| 접근성 | REQ-UI-017 ~ 022 | AC-UI-017 ~ AC-UI-022 |
| 반응형 | REQ-UI-023 ~ 024 | AC-UI-023 ~ AC-UI-024 |

| 상위 의존 SPEC | 관계 |
|---------------|------|
| SPEC-OMOK-001 | 코어 게임 로직(보드/착수/턴/AI/승패/재시작). 본 SPEC은 그 상태를 표시하는 표현 계층으로, 로직 요구사항을 중복하지 않고 참조만 한다. |
