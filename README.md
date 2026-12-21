# dsh-officegen（纯 JS 正式办公文档生成）

> **npm 包名**：`dsh-officegen` · **Cordis Row ID**：`perrylink-office-author` · **Wave 2 (P1)**

## 能力边界与安全模型
- 默认路径 100% 纯 JS 生成 PPTX / DOCX / XLSX / PDF，零 Office COM 与原生编译依赖（G4）。
- 内置 **CJK 字符宽度估算与文本框溢出预检**（`office_validate_layout`），提前发现中英文混排溢出。
- 所有输出文件经 `realpath` 隔离在 `$DSH_HOME/dsh-officegen/outputs/` 内，防路径穿越（G7）。

## 工具清单（6 个）
`office_create_pptx` · `office_create_docx` · `office_create_xlsx` · `office_create_pdf` · `office_validate_layout` · `office_render_preview`
