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

# Acceptance Criteria: SPEC-OMOK-UI-001 Omok UI / Layout / Visual Design

각 수용 기준은 Given-When-Then 형식이며, Run 단계의 프론트엔드 구현 및 시각 검증(DOM 검사 / computed style / 대비 측정 / 뷰포트 검사)으로 직접 변환 가능하다.
EARS 키워드, ID, 색상 hex, 서체명, Tailwind 클래스 예시는 영어로, 설명은 한국어로 유지한다.

---

## A. 페이지 레이아웃 구조

### AC-UI-001 — 단일 컬럼 4영역 레이아웃 (REQ-UI-001)

- **Given** 게임 페이지가 로드된 상태에서
- **When** 페이지 구조를 검사하면
- **Then** 단일 컬럼 중앙 정렬 레이아웃 안에 (1) 헤더/제목, (2) 보드 영역, (3) 상태 영역, (4) "새 게임 시작" 버튼이 위에서 아래로 이 순서로 존재하고, 콘텐츠가 `max-width` 컨테이너(예: `max-w-3xl mx-auto`)로 감싸여 좌우 여백이 확보된다.

### AC-UI-002 — 제목 헤더 (REQ-UI-002)

- **Given** 페이지가 로드된 상태에서
- **When** 헤더 영역을 확인하면
- **Then** 게임 제목 텍스트가 표시되고, 해당 제목의 `font-family`가 `Cormorant Garamond`로 적용되어 있다.

## B. CDN 통합

### AC-UI-003 — Tailwind Play CDN 단일 스크립트, 무빌드 (REQ-UI-003)

- **Given** `index.html` 소스가 주어진 상태에서
- **When** `<head>`를 검사하면
- **Then** `https://cdn.tailwindcss.com` 를 가리키는 `<script>`가 정확히 1건 존재하고, 프로젝트에 빌드 설정(package.json 빌드 스크립트, PostCSS/Tailwind CLI 산출물)이 없다.

### AC-UI-004 — Google Fonts 로드 (REQ-UI-004)

- **Given** `index.html` 소스가 주어진 상태에서
- **When** `<head>`를 검사하면
- **Then** `Cormorant Garamond`와 `Libre Baskerville` 두 서체를 로드하는 Google Fonts `<link>`가 존재한다.

## C. 디자인 토큰 적용

### AC-UI-005 — 색상 팔레트 적용 (REQ-UI-005)

- **Given** 렌더링된 페이지에서
- **When** 주요 요소의 computed style을 확인하면
- **Then** 배경은 `#FFFFFF`, 기본 텍스트는 `#171717`, CTA(새 게임 버튼) 강조색은 `#D4AF37` 토큰을 사용하며, 팔레트 외 임의 색이 주요 표면에 사용되지 않는다.

### AC-UI-006 — 서체 매핑 및 컨테이너 정렬 (REQ-UI-006)

- **Given** 렌더링된 페이지에서
- **When** 헤딩과 본문/상태/버튼 텍스트의 `font-family`를 확인하면
- **Then** 헤딩은 `Cormorant Garamond`, 본문·상태·버튼 라벨은 `Libre Baskerville`이고, 전체 콘텐츠가 일관된 `max-width` 컨테이너 안에 정렬된다.

## D. 보드 렌더링

### AC-UI-007 — 30×30 정사각 그리드 + 격자선 (REQ-UI-007)

- **Given** 페이지가 로드된 상태에서
- **When** 보드 영역을 검사하면
- **Then** CSS Grid 기반 30×30(총 900개) cell이 존재하고, 각 cell의 가로:세로 비율이 1:1(square)이며, 격자선이 시각적으로 구분되어 보인다.

### AC-UI-008 — 반응형 보드 fit (REQ-UI-008)

- **Given** 보드가 표시된 상태에서
- **When** 뷰포트 너비를 375px / 768px / 1024px / 1440px로 바꾸면
- **Then** 각 너비에서 보드 전체가 가로 스크롤 없이 화면 안에 들어오고, cell의 정사각형 비율이 유지된다.

## E. 돌 시각화

### AC-UI-009 — 흑/백 돌 구분 및 중앙 배치 (REQ-UI-009)

- **Given** 보드의 한 cell에 흑돌이, 다른 cell에 백돌이 놓인 상태에서
- **When** 두 돌의 시각 표현을 확인하면
- **Then** 흑돌은 채워진(filled) 진한 원, 백돌은 밝은/외곽선(outlined) 원으로 표시되어 색상 외 명도·외곽선 차이로도 구분되며, 각 돌이 cell 중앙에 위치한다.

## F. 턴·상태 표시

### AC-UI-010 — 진행 중 현재 차례 표시 (REQ-UI-010)

- **Given** 게임이 진행 중인 상태에서
- **When** 상태 영역을 확인하면
- **Then** 현재 차례("흑돌(당신)" 또는 "백돌(컴퓨터)")가 텍스트로 두드러지게 표시된다.

### AC-UI-011 — 게임 종료 결과 메시지 (REQ-UI-011)

- **Given** 게임이 승리 또는 패배로 종료된 상태에서
- **When** 상태 영역을 확인하면
- **Then** 결과 메시지("승리했습니다" 또는 "패배했습니다")가 두드러지게 표시된다.

## G. 승리 라인 강조

### AC-UI-012 — 승리 5목 라인 골드 강조 (REQ-UI-012)

- **Given** 한쪽이 5목을 완성해 게임이 종료되고 승리 라인 5개 cell 좌표가 주어진 상태에서
- **When** 종료 화면을 확인하면
- **Then** 그 5개 돌의 라인이 골드(`#D4AF37`) 강조로 다른 돌과 구분되게 표시된다.

## H. 재시작 컨트롤

### AC-UI-013 — 골드 CTA 버튼 + 커서 + hover 피드백 (REQ-UI-013)

- **Given** 페이지가 로드된 상태에서
- **When** "새 게임 시작" 버튼을 확인하고 포인터를 올리면(hover)
- **Then** 버튼이 골드(`#D4AF37`) CTA 스타일이고 `cursor: pointer`가 적용되며, hover 시 150–300ms 트랜지션으로 시각 피드백(명도 변화 또는 미세한 `translateY`)이 나타난다.

## I. 상호작용 피드백

### AC-UI-014 — 사람 차례 빈칸 hover affordance (REQ-UI-014)

- **Given** 사람(흑돌)의 차례이고 대상 cell이 빈칸인 상태에서
- **When** 사용자가 그 빈 cell 위에 포인터를 올리면(hover)
- **Then** 해당 cell에 착수 가능함을 알리는 시각 단서(옅은 골드/그레이 배경 또는 반투명 돌 미리보기)가 표시된다.

### AC-UI-015 — 점유 cell / 비차례 시 affordance 억제 (REQ-UI-015)

- **Given** 대상 cell이 이미 점유되었거나 사람의 차례가 아닌 상태에서
- **When** 사용자가 그 cell 위에 포인터를 올리면
- **Then** placement affordance가 표시되지 않아 착수 가능한 것처럼 오인되지 않는다.

### AC-UI-016 — 전환 시간 및 layout-shift 없음 (REQ-UI-016)

- **Given** hover·focus 상태 변화가 있는 요소들에서
- **When** 상태 전환과 인접 요소 위치를 관찰하면
- **Then** 전환 시간이 150–300ms 범위이고, hover로 인해 이웃 요소가 밀리는 layout shift(위치 변동을 일으키는 `scale` 등)가 발생하지 않는다.

## J. 접근성

### AC-UI-017 — 가시적 키보드 포커스 (REQ-UI-017)

- **Given** 페이지가 로드된 상태에서
- **When** Tab 키로 빈 cell 또는 "새 게임 시작" 버튼에 포커스를 이동하면
- **Then** 가시적인 포커스 인디케이터(예: `focus-visible` 골드 ring/outline)가 나타난다.

### AC-UI-018 — ARIA 속성 (REQ-UI-018)

- **Given** 렌더링된 페이지에서
- **When** 상태 영역과 "새 게임 시작" 버튼의 접근성 속성을 확인하면
- **Then** 상태 영역은 `aria-live="polite"`로 변경을 알리고, 버튼은 명확한 접근성 라벨(`aria-label` 또는 가시 텍스트)을 가진다.

### AC-UI-019 — 색상 단독 의존 금지 (REQ-UI-019)

- **Given** 게임 상태(차례·승패·흑/백 돌)가 표시된 상태에서
- **When** 색상을 무시(흑백 변환 가정)하고 화면을 확인하면
- **Then** 텍스트 라벨과 형태(채움/외곽선) 차이만으로 차례·승패·돌 색을 구분할 수 있다.

### AC-UI-020 — 텍스트 대비 4.5:1 (REQ-UI-020)

- **Given** 렌더링된 페이지에서
- **When** 본문·상태·버튼 텍스트와 배경의 명도 대비를 측정하면
- **Then** 모든 텍스트의 대비가 4.5:1 이상이다(WCAG AA).

### AC-UI-021 — prefers-reduced-motion 존중 (REQ-UI-021)

- **Given** OS/브라우저 설정이 `prefers-reduced-motion: reduce`인 상태에서
- **When** hover·전환·승리 강조 등 상호작용을 수행하면
- **Then** 비필수 애니메이션·트랜지션이 비활성화되거나 최소화된다.

### AC-UI-022 — 아이콘은 SVG (REQ-UI-022)

- **Given** 렌더링된 페이지에서
- **When** 아이콘이 사용된 위치를 검사하면
- **Then** 아이콘이 인라인 SVG(Heroicons/Lucide 계열)로 구현되어 있고, 이모지 문자가 아이콘 용도로 사용되지 않는다.

## K. 반응형

### AC-UI-023 — 4개 브레이크포인트 사용성 (REQ-UI-023)

- **Given** 페이지가 로드된 상태에서
- **When** 뷰포트를 375px / 768px / 1024px / 1440px로 각각 설정하면
- **Then** 각 너비에서 헤더·보드·상태·"새 게임 시작" 버튼이 모두 보이고 접근 가능하며 레이아웃이 깨지지 않는다.

### AC-UI-024 — 모바일 가로 스크롤 없음 (REQ-UI-024)

- **Given** 뷰포트가 375px(좁은 모바일)인 상태에서
- **When** 페이지를 확인하면
- **Then** 문서에 가로 스크롤이 발생하지 않는다(`document.documentElement.scrollWidth <= clientWidth`).

---

## Edge Cases (엣지 케이스)

- **EC-UI-01**: 보드 가장자리/모서리 cell에 놓인 돌도 cell 중앙에 정렬되어 잘리지 않는다(AC-UI-009).
- **EC-UI-02**: 승리 라인이 보드 경계에 걸친 경우(가로·세로·대각선 모두)에도 5개 cell 전부가 골드 강조된다(AC-UI-012).
- **EC-UI-03**: AI 계산 중에는 빈칸 hover affordance가 표시되지 않는다(AC-UI-015).
- **EC-UI-04**: 게임 종료 후 상태 영역에는 결과 메시지가 남고 현재 차례 표기는 더 이상 갱신되지 않는다(AC-UI-010/011).
- **EC-UI-05**: 가장 좁은 375px에서도 보드가 fit되어 가로 스크롤이 없으며 cell이 정사각을 유지한다(AC-UI-008/024).
- **EC-UI-06**: `prefers-reduced-motion: reduce` 환경에서 승리 라인 강조는 애니메이션 없이 정적 상태로 표시된다(AC-UI-021).

---

## Quality Gate Criteria (품질 게이트)

- 모든 AC(AC-UI-001 ~ AC-UI-024)에 대응하는 시각/DOM 검증이 통과한다.
- 런타임 의존성은 Tailwind Play CDN `<script>` 1건 + Google Fonts `<link>` 1건뿐이며 빌드 단계가 없다(NFR-UI-BUILD-001).
- 색상·서체 토큰은 `.moai/design/design-system/omok/MASTER.md` 단일 출처를 따른다(NFR-UI-CONSISTENCY-001).
- WCAG AA: 텍스트 대비 4.5:1, 가시 포커스, 모션 존중, 색상 단독 의존 금지 충족(NFR-UI-A11Y-001).
- spec.md의 Exclusions(게임 로직·AI·승패 알고리즘, 다크모드/테마, 사운드, 설정, 온라인 UI, 점수판/타이머, 빌드 파이프라인)가 구현에 포함되지 않았음을 확인.

---

## Definition of Done (완료 정의)

- [ ] REQ-UI-001 ~ 024 전 요구사항이 구현되고 대응 AC가 통과한다.
- [ ] 무빌드(CDN 2건)로 `index.html`을 열어 디자인 토큰이 적용된 화면이 렌더링된다.
- [ ] 30×30 정사각 보드가 375/768/1024/1440px에서 가로 스크롤 없이 표시된다.
- [ ] 흑/백 돌, 현재 차례, 승패 결과, 승리 라인(골드)이 색상 외 단서와 함께 정확히 표시된다.
- [ ] "새 게임 시작" 골드 CTA의 hover/focus 피드백과 빈칸 hover affordance가 layout-shift 없이 동작한다.
- [ ] 키보드 포커스 가시성, ARIA, 4.5:1 대비, `prefers-reduced-motion`, SVG 아이콘 기준 충족.
- [ ] 게임 로직·승패 판정은 SPEC-OMOK-001에 위임되었고 본 SPEC에서 재구현하지 않았음을 확인.
