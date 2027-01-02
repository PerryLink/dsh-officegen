<div align="center">

# dsh-officegen

**DSH용 무네트워크·순수 JS Office 문서 생성 플러그인: 결정론적 파이프라인으로 PPTX / DOCX / XLSX / PDF를 로컬 생성하고 CJK 오버플로 사전 검사 및 로컬 미리보기 제공**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 호환 · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 주요 기능

- **4종 포맷 순수 JS 로컬 생성**: 클라우드 API 없이 격리된 로컬 출력 디렉터리에 PPTX, DOCX, XLSX, PDF 파일을 직접 생성합니다.
- **테마 토큰 및 차트 삽입**: 일관된 디자인 토큰을 적용하고 `dsh-chartforge`에서 내보낸 고해상도 PNG 차트를 바로 삽입할 수 있습니다.
- **CJK 문자 폭 및 오버플로 사전 검사**: `office_validate_layout`로 전각 문자 폭을 추정해 파일 생성 전 텍스트 상자 넘침을 조기에 차단합니다.
- **선택적 로컬 시각 미리보기**: `office_render_preview`로 로컬 Typst 또는 LibreOffice를 연동해 레이아웃 미리보기를 렌더링합니다.

## 빠른 시작

DSH 프로필에 플러그인을 설치합니다:

```bash
dsh plugin --profile <name> add dsh-officegen
```

DSH 세션에서 `office_validate_layout`로 레이아웃을 사전 검사한 뒤 `office_create_pptx`, `office_create_docx`, `office_create_xlsx`, `office_create_pdf`를 호출해 문서를 생성하세요.

## 도구 목록

| 도구 이름 | 권한 경계 | 설명 |
| :--- | :--- | :--- |
| `office_create_pptx` | 로컬 격리 쓰기 | 테마 토큰과 차트 삽입을 지원하는 순수 JS PPTX 생성 |
| `office_create_docx` | 로컬 격리 쓰기 | 구조화된 공식 DOCX 문서를 순수 JS로 생성 |
| `office_create_xlsx` | 로컬 격리 쓰기 | 구조화된 XLSX 스프레드시트를 순수 JS로 생성 |
| `office_create_pdf` | 로컬 격리 쓰기 | 결정론적 공식 PDF 문서를 순수 JS로 생성 |
| `office_validate_layout` | 로컬 읽기 전용 | CJK 문자 폭 추정 및 텍스트 상자 오버플로 사전 검사 |
| `office_render_preview` | 선택적 로컬 CLI | 로컬 Typst 또는 LibreOffice를 연동해 시각 미리보기 렌더링 |

## 설정

| 키 | 타입 | 기본값 | 설명 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | `dsh-officegen` 플러그인 도구 활성화 여부 |
| `strictCjkOverflowCheck` | `boolean` | `true` | 엄격한 CJK 문자 폭 추정 및 오버플로 사전 검사 적용 |
| `maxSummaryBytes` | `number` | `8192` | 에이전트에 반환하는 구조화 요약의 최대 바이트 크기 |

## 보안 및 격리

- **`network:none` 선언**: 핵심 생성 및 검증 파이프라인은 완전 오프라인으로 동작하며 외부 네트워크 통신을 수행하지 않습니다.
- **격리된 출력 디렉터리**: 모든 산출물은 지정된 로컬 격리 경로 내부에만 기록되어 경로 이탈을 방지합니다.
- **응답 크기 제한**: `maxSummaryBytes`로 요약 크기를 제한해 컨텍스트 창을 보호합니다.

## 문서 및 라이선스

- 마켓 소개 문서: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 스크린샷 스토리보드: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: [LICENSE](LICENSE)
