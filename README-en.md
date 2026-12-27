# dsh-officegen

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Pure-JS PPTX / DOCX / XLSX / PDF authoring plugin
<!-- automd:compat -->

## Overview

`dsh-officegen` is an offline DeepSeek Harness plugin for generating formal office deliverables. Its default path builds PPTX, DOCX, XLSX, and PDF files in 100% pure JavaScript with zero Office COM or native compilation dependencies, includes built-in **CJK character-width and text-box overflow pre-checks** (`office_validate_layout`), supports corporate theme tokens and optional local Typst/LibreOffice preview rendering, and isolates all writes under `$DSH_HOME/dsh-officegen/outputs/`.

## Quick Start

1. Install the plugin:

```bash
dsh plugin --profile <profile> add dsh-officegen
```

2. Mount `cordis.patch.yml` in your profile:

```yaml
- insert:
    - id: perrylink-office-author
      name: 'dsh-officegen'
      config:
        enabled: true
        strictCjkOverflowCheck: true
        maxSummaryBytes: 8192
```

3. Try a first prompt in chat: `Run office_validate_layout on this quarterly report outline to check CJK text-box overflow, then generate a deck with office_create_pptx`. You can also use `office_create_docx`, `office_create_xlsx`, or `office_create_pdf`.

## Core Capabilities

- **100% pure-JS authoring**: Generates PPTX, DOCX, XLSX, and PDF offline with zero Microsoft Office COM, Python, or native build dependencies.
- **CJK layout overflow pre-check (`office_validate_layout`)**: Estimates CJK/Latin mixed-script widths to catch text-box overflow before writing final files.
- **Isolated output directory**: Enforces `realpath`-verified writes strictly inside `$DSH_HOME/dsh-officegen/outputs/`.
- **Optional local preview bridge (`office_render_preview`)**: Bridges locally installed Typst or LibreOffice when visual page previews are requested.

## How It Works

1. Accepts structured outlines, tabular data, and theme tokens, running CJK width and overflow checks when `strictCjkOverflowCheck: true`.
2. Writes PPTX, DOCX, XLSX, or PDF deliverables via pure-JS builders into `$DSH_HOME/dsh-officegen/outputs/`.
3. Optionally invokes local Typst or LibreOffice via `office_render_preview` to inspect rendered pages.

## Commands, Tools & UI

This plugin registers 6 tools and provides no standalone web UI or CLI subcommands:

| Tool | Access | Purpose |
| :--- | :--- | :--- |
| `office_create_pptx` | Local write | Generate PPTX presentations in pure JS |
| `office_create_docx` | Local write | Generate DOCX documents in pure JS |
| `office_create_xlsx` | Local write | Generate XLSX spreadsheets in pure JS |
| `office_create_pdf` | Local write | Generate PDF documents in pure JS |
| `office_validate_layout` | Local read | Run CJK character-width and text-box overflow pre-checks |
| `office_render_preview` | Optional local CLI | Render visual previews via local Typst or LibreOffice |

## Configuration

Key options: `enabled`, `strictCjkOverflowCheck` (default `true`), and `maxSummaryBytes` (default `8192`).

See [Configuration & Tool Reference](docs/configuration.md) for full details.

## Security Boundaries, Permissions & Known Limitations

- **Declared permissions**: `filesystem:write`, `network:none`.
- **Output isolation**: All file writes are `realpath`-verified inside `$DSH_HOME/dsh-officegen/outputs/` to prevent path traversal.
- **Preview prerequisite**: Core generation requires no external binaries; only `office_render_preview` expects local Typst or LibreOffice.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Package manager**: `pnpm@11.28.5`

## Extensions & Advanced Usage

- **Pair with `dsh-chartforge`**: Generate and lint deterministic diagrams/charts in `dsh-chartforge`, then embed the exported PNG/SVG into `dsh-officegen` decks or reports.
- **Strict CJK QA**: Keep `strictCjkOverflowCheck: true` enabled in batch generation pipelines to catch overflowing Chinese/English titles early.

## FAQ

**Can `dsh-officegen` generate PPTX and DOCX on a headless Linux server without Office?**
Yes. All four document-creation tools are pure JS with zero Office COM or GUI dependencies.

**Where are generated files saved?**
All deliverables are written inside `$DSH_HOME/dsh-officegen/outputs/` so source repositories and arbitrary system paths stay untouched.

## Ecosystem & Interoperability

`dsh-officegen` is part of the [PerryLink](https://github.com/PerryLink) DeepSeek Harness plugin family and pairs directly with `dsh-chartforge` and `dsh-avbrief`.

## Development & License

Run the full local verification suite (typecheck, tests, and G1–G8 static gate):

```bash
pnpm run check
```

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
