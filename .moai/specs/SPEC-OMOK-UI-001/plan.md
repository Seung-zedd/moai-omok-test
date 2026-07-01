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

# Implementation Plan: SPEC-OMOK-UI-001 Omok UI / Layout / Visual Design

## Goal (목표)

브라우저에서 폴더를 열어 즉시 플레이 가능한 오목 게임의 **표현(presentation) 계층**을 구현한다.
"Classic Black + Gold"(Exaggerated Minimalism) 방향을 Tailwind Play CDN(무빌드)로 적용하여,
페이지 레이아웃 · 30×30 보드 · 돌/상태/승리 라인 시각화 · 상호작용 피드백 · 접근성 · 반응형을 완성한다.

게임 규칙·AI·승패 계산은 **SPEC-OMOK-001**이 담당하며, 본 계획은 그 상태를 화면에 연결·표시하는 데 한정한다.

---

## Dependency on SPEC-OMOK-001 (선행 의존)

[HARD] 본 UI SPEC은 SPEC-OMOK-001(코어 게임 로직)에 의존한다.

본 SPEC이 SPEC-OMOK-001에 기대하는 노출 정보(표시를 위해 필요):
- 보드 상태: 각 cell이 빈칸/흑/백 중 무엇인지 (REQ-UI-007/009 표시 근거)
- 현재 차례: 사람(흑) 또는 AI(백), 그리고 "AI 계산 중" 여부 (REQ-UI-010/014/015)
- 게임 종료 상태: 진행 중 / 승리 / 패배 (REQ-UI-011)
- 승리 라인 좌표: 승리를 만든 5개 cell의 위치 (REQ-UI-012 골드 강조의 입력)

> ASSUMPTION (Run 단계에서 확인 필요): REQ-UI-012(승리 라인 골드 강조)는 SPEC-OMOK-001의
> 승패 판정 로직(REQ-OMOK-016, 마지막 착수 기준 4방향 검사)이 **승리 5목 라인의 cell 좌표 목록을
> 외부에 노출**한다는 전제에 의존한다. SPEC-OMOK-001이 현재 "승/패 여부"만 노출하고 라인 좌표를
> 노출하지 않는다면, Run 단계에서 코어 측에 라인 좌표 노출을 추가하거나(SPEC-OMOK-001 보강),
> 마지막 착수 기준으로 UI 측에서 라인을 재구성하는 방식을 선택해야 한다. 이 결정은 표현 계층
> 단독으로 확정할 수 없으므로 통합 시점에 명시적으로 정렬한다.

---

## Technical Approach (기술 접근)

- **무빌드 CDN 구성**: `index.html` `<head>`에 Tailwind Play CDN `<script>` 1건 + Google Fonts `<link>` 1건. 빌드/번들/트랜스파일 없음(REQ-UI-003/004, NFR-UI-BUILD-001).
- **디자인 토큰 등록**: Tailwind Play CDN의 인라인 설정(`tailwind.config = { theme: { extend: { colors: {...}, fontFamily: {...} } } }`)으로 팔레트(`#171717`, `#D4AF37`, `#FFFFFF`)와 두 서체를 토큰화하여 유틸리티 클래스로 일관 적용(REQ-UI-005/006).
- **레이아웃**: 단일 컬럼 + 중앙 정렬 + `max-width` 컨테이너. 헤더 → 보드 → 상태 → 컨트롤 수직 스택(REQ-UI-001/002).
- **보드**: CSS Grid `grid-template-columns: repeat(30, 1fr)` 형태의 정사각 그리드. 격자선은 Tailwind만으로 깔끔히 표현하기 어려우므로 **최소 커스텀 CSS**(또는 배경/보더 기법)로 보완(REQ-UI-007, NFR-UI-CSS-001). 보드 컨테이너는 `aspect-square` + 반응형 최대폭으로 가로 스크롤 없이 fit(REQ-UI-008/024).
- **돌**: cell 내부 중앙에 원형 요소. 흑돌 = filled dark, 백돌 = light + border/shadow. 색상 외 형태 차이로 구분(REQ-UI-009/019).
- **상태/승리 라인**: 상태 텍스트는 `aria-live` 영역으로, 승리 라인은 골드 강조 클래스 토글로 표현(REQ-UI-010/011/012/018).
- **상호작용**: 빈칸 hover affordance + 버튼 hover/focus 피드백, 모든 전환 150–300ms, layout-shift 없는 hover(REQ-UI-013~017).
- **접근성/모션**: `focus-visible` ring, 4.5:1 대비, `prefers-reduced-motion` 미디어쿼리로 전환 차단, SVG 아이콘(REQ-UI-017/020/021/022).

> 마크업 구조·클래스 조합·파일 분할 등 세부 설계(HOW)는 Run 단계에서 확정한다. 본 문서는 접근 전략만 기술한다.

---

## Milestones (우선순위 기반, 시간 추정 없음)

### M1 — 골격 & CDN/토큰 통합 (Priority: High)

- `index.html` `<head>`에 Tailwind Play CDN + Google Fonts 로드, 인라인 `tailwind.config`로 토큰 등록.
- 단일 컬럼 중앙 정렬 레이아웃(헤더/보드/상태/컨트롤 슬롯)과 `max-width` 컨테이너.
- 대상: REQ-UI-001, 002, 003, 004, 005, 006.
- 완료 조건: 토큰이 적용된 빈 레이아웃이 무빌드로 브라우저에 렌더링.

### M2 — 보드 그리드 렌더링 (Priority: High)

- 30×30 CSS Grid(900 cell), 정사각 cell, 가시 격자선, 반응형 fit.
- 대상: REQ-UI-007, 008.
- 완료 조건: 가로 스크롤 없이 정사각 격자 30×30이 표시되고 cell이 정렬됨.

### M3 — 돌 · 상태 · 승리 라인 시각화 (Priority: High)

- 흑/백 돌 시각화(형태 구분), 현재 차례·승패 결과 표시, 승리 라인 골드 강조.
- 대상: REQ-UI-009, 010, 011, 012, 019.
- 완료 조건: 임의 보드 상태에서 돌·차례·결과·승리 라인이 정확히 표시됨.

### M4 — 컨트롤 & 상호작용 피드백 (Priority: Medium)

- "새 게임 시작" 골드 CTA 버튼, 빈칸 hover affordance, 전환/포커스 피드백, layout-shift 없음.
- 대상: REQ-UI-013, 014, 015, 016, 017.
- 완료 조건: 사람 차례 빈칸 hover 단서, 버튼 hover/focus 피드백이 150–300ms 전환으로 동작.

### M5 — 접근성 & 반응형 마감 (Priority: Medium)

- ARIA(`aria-live`/`aria-label`), 4.5:1 대비, `prefers-reduced-motion`, SVG 아이콘, 브레이크포인트 검증.
- 대상: REQ-UI-018, 020, 021, 022, 023, 024.
- 완료 조건: 375/768/1024/1440px에서 가로 스크롤 없이 사용 가능, 키보드·모션·대비 기준 충족.

---

## Risks & Mitigations (위험 및 완화)

| 위험 | 영향 | 완화 |
|------|------|------|
| Tailwind Play CDN은 런타임 JIT라 초기 FOUC/스타일 지연 가능 | 중 | 핵심 임계 스타일/폰트 fallback 지정, 단순한 마크업 유지 |
| 900칸 Grid에서 cell border로 격자선 그릴 때 이중 보더·정렬 어긋남 | 중 | gap+배경 또는 단일 보더 전략 사용, 커스텀 CSS 최소화(NFR-UI-CSS-001) |
| 30×30이 375px 모바일에서 cell이 과소해 클릭/터치 난이도↑ | 중 | 보드 `aspect-square`+최대폭 균형, 터치 타깃 확보 범위 내 축소 |
| `prefers-reduced-motion` 누락으로 a11y 위반 | 중 | 미디어쿼리로 전환 일괄 차단(REQ-UI-021) 우선 구현·검증 |
| 흑/백·차례를 색상만으로 구분해 a11y 위반 | 중 | 텍스트 라벨 + 형태(채움/외곽선) 병행(REQ-UI-019) |
| REQ-UI-012 승리 라인 강조에 필요한 라인 좌표를 코어가 미노출 | 중 | 의존성 섹션 ASSUMPTION 참조 — 통합 시 코어 보강 또는 UI 재구성 결정 |

---

## Dependencies (의존성)

- **선행 SPEC**: SPEC-OMOK-001 (코어 게임 로직). 본 SPEC은 표현 계층으로 이 로직의 상태를 표시.
- **디자인 출처**: `.moai/design/design-system/omok/MASTER.md` (토큰 단일 출처).
- **기술 출처**: `.moai/project/tech.md` (Tailwind Play CDN, 무빌드, DOM Grid), `.moai/project/product.md`.
- **외부(런타임)**: Tailwind Play CDN `<script>` 1건, Google Fonts `<link>` 1건. 그 외 의존성 0개.

---

## Out of Scope (이 계획에서 다루지 않음)

spec.md의 `## Exclusions` 항목 전체를 따른다(게임 로직·AI·승패 알고리즘은 SPEC-OMOK-001, 그리고 다크모드/테마, 사운드, 설정 메뉴, 온라인·멀티플레이 UI, 점수판/타이머 UI, 빌드 파이프라인, 추가 외부 의존성 제외).
