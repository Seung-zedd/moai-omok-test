# 변경 사항

모든 주목할 만한 변경 사항이 이 파일에 문서화됩니다.

이 형식은 [Keep a Changelog](https://keepachangelog.com/)를 따릅니다.

## [1.0.0] - 2026-07-01

### 추가됨

- **SPEC-OMOK-001**: 오목 게임 핵심 기능 구현 완료
- **30×30 보드 렌더링**: CSS Grid 기반 900칸 격자 렌더링
- **싱글 플레이**: 흑돌(사람, 선공) vs 백돌(AI) 게임 모드
- **4방향 승패 판정**: 가로/세로/대각선(↘/↙) 5목 이상 연속 감지 (자유 규칙 — 장목/6목 이상도 승리 인정)
- **승리 라인 강조**: 게임 종료 시 승리를 이루는 5개(이상) 돌 좌표를 (시작..끝) 순서로 노출하고 UI에서 골드 색으로 강조 표시
- **근접 후보 휴리스틱 AI**: 기존 돌 주변(±2칸 범위) 내에서만 후보 칸 탐색, 900칸 전체 완전 탐색 회피
- **AI 4단계 우선순위**:
  1. 즉시 승리 수 선택 (자신이 5목 완성 가능)
  2. 즉시 차단 (상대의 5목 완성 방지)
  3. 공격 점수 최대 (자신의 연속 라인 확장)
  4. Fallback (기존 돌 근처 합리적인 빈칸)
- **게임 종료 잠금**: 승리/패배 상태에서 추가 착수 거부
- **게임 재시작**: "새 게임" 버튼으로 보드 초기화 및 게임 상태 복구
- **테스트 스위트**: node:test 기반 33/33 테스트 통과
  - `test/board-state.test.js`: 보드 상태 모델 테스트 (12개)
  - `test/win-checker.test.js`: 승패 판정 로직 테스트 (11개)
  - `test/ai.test.js`: AI 수 생성 테스트 (10개)
- **Vanilla JS (ES Modules)**: 외부 프레임워크·빌드 도구 없음
- **CSS Grid 렌더링**: DOM 셀 기반 그리드 (Canvas 대신 접근성·디버깅 우선)
- **Tailwind CSS Play CDN**: 무빌드 유틸리티 CSS 스타일링
- **Classic Black + Gold 디자인**: Primary #171717 · CTA #D4AF37
- **브라우저 검증**: Chrome/Firefox/Safari/Edge 최신 버전에서 동작 확인

### 기술

| 계층 | 기술 |
|------|------|
| 마크업 | HTML5 |
| 스타일 | CSS Grid · Tailwind CSS Play CDN · Google Fonts |
| 로직 | Vanilla JavaScript (ES Modules) |
| 빌드 | 없음 (무빌드) |
| 테스트 | node:test (Node.js 내장 테스트 러너) |
| 패키지 관리 | npm (package.json) |

### 제외사항

- 멀티플레이 (별도 네트워크 아키텍처 필요)
- 백엔드 서버/데이터베이스
- 사용자 인증
- 금수 판정 (3-3, 4-4, 장목 금지 규칙 없음 — 자유 규칙 적용)
- 무승부 선언 (보드 가득 참해도 자동 종료 없음)

---

[1.0.0]: https://github.com/icarus02099/moai-omok-test/releases/tag/v1.0.0
