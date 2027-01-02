<div align="center">

# dsh-officegen

**Zero-network, pure-JS Office document authoring plugin for DSH: deterministic local PPTX / DOCX / XLSX / PDF generation with CJK overflow pre-checks and optional local preview**

> Built for Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Key Features

- **Pure-JS four-format local authoring**: Generate structured PPTX decks, formal DOCX documents, XLSX spreadsheets, and deterministic PDFs directly in an isolated local output directory without cloud APIs.
- **Theme tokens & chart embedding**: Apply consistent typography and color tokens, and embed high-resolution PNG charts exported by `dsh-chartforge`.
- **CJK character-width & overflow pre-check**: Run `office_validate_layout` before writing files to estimate CJK glyph widths and catch text-box overflow early.
- **Optional local visual preview**: Bridge local Typst or LibreOffice via `office_render_preview` to inspect rendered pages before delivery.

## Quick Start

Install the plugin into your DSH profile:

```bash
dsh plugin --profile <name> add dsh-officegen
```

In a DSH session, validate slide or document copy with `office_validate_layout`, then call `office_create_pptx`, `office_create_docx`, `office_create_xlsx`, or `office_create_pdf` to write artifacts into the isolated output directory.

## Tool Reference

| Tool | Boundary | Description |
| :--- | :--- | :--- |
| `office_create_pptx` | Local isolated write | Generates pure-JS PPTX decks with theme tokens and chart embedding |
| `office_create_docx` | Local isolated write | Generates pure-JS formal DOCX documents |
| `office_create_xlsx` | Local isolated write | Generates pure-JS structured XLSX spreadsheets |
| `office_create_pdf` | Local isolated write | Generates pure-JS deterministic formal PDF documents |
| `office_validate_layout` | Local read-only | Estimates CJK character widths and pre-checks text-box overflow |
| `office_render_preview` | Optional local CLI | Bridges local Typst or LibreOffice to render visual previews |

## Configuration

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | Enables or disables the `dsh-officegen` plugin tools |
| `strictCjkOverflowCheck` | `boolean` | `true` | Enforces strict CJK character-width estimation and text-box overflow pre-checks |
| `maxSummaryBytes` | `number` | `8192` | Maximum byte size for structured summaries returned to the agent |

## Security & Isolation

- **Declared `network:none`**: Core generation and layout validation run completely offline with zero external network calls or cloud uploads.
- **Isolated output boundary**: Generated files are confined to the local isolated output directory to prevent path traversal or unintended overwrites.
- **Bounded tool output**: Summaries are capped by `maxSummaryBytes` to protect the agent context window.

## Documentation & License

- Market copy: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: [LICENSE](LICENSE)
