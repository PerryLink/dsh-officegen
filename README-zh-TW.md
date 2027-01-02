<div align="center">

# dsh-officegen

**面向 DSH 的零網路、純 JS Office 文件產生外掛：以確定性管線於本機產生 PPTX / DOCX / XLSX / PDF，內建 CJK 溢位預檢與本機排版預覽**

> 適配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **四格式純 JS 本機產生**：透過 `office_create_pptx`、`office_create_docx`、`office_create_xlsx` 與 `office_create_pdf` 於本機隔離輸出目錄直接建立簡報、正式文件、試算表與 PDF，無需雲端 API。
- **主題權杖與圖表嵌入**：支援一致的配色與排版權杖，並可直接嵌入 `dsh-chartforge` 匯出的高解析度 PNG 圖表。
- **CJK 字寬與文字方塊溢位預檢**：透過 `office_validate_layout` 在落盤前估算中日韓全形字元寬度，提早攔截標題換行與文字方塊溢位。
- **可選本機視覺預覽橋接**：透過 `office_render_preview` 可選呼叫本機 Typst 或 LibreOffice 渲染版面預覽。

## 快速開始

將外掛安裝到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-officegen
```

在 DSH 對話中先以 `office_validate_layout` 檢查文案與 CJK 容量，再呼叫 `office_create_pptx`、`office_create_docx`、`office_create_xlsx` 或 `office_create_pdf` 輸出檔案至隔離目錄。

## 工具清單

| 工具名稱 | 權限邊界 | 說明 |
| :--- | :--- | :--- |
| `office_create_pptx` | 本機隔離目錄寫入 | 純 JS 產生含主題權杖與圖表嵌入的 PPTX 簡報 |
| `office_create_docx` | 本機隔離目錄寫入 | 純 JS 產生結構化正式 DOCX 文件 |
| `office_create_xlsx` | 本機隔離目錄寫入 | 純 JS 產生結構化 XLSX 試算表 |
| `office_create_pdf` | 本機隔離目錄寫入 | 純 JS 產生確定性正式 PDF 文件 |
| `office_validate_layout` | 本機唯讀 | 估算 CJK 字元寬度並預檢文字方塊溢位風險 |
| `office_render_preview` | 可選本機 CLI | 橋接本機 Typst 或 LibreOffice 渲染視覺預覽 |

## 配置說明

| 鍵 | 類型 | 預設值 | 說明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | 是否啟用 `dsh-officegen` 外掛與文件產生工具 |
| `strictCjkOverflowCheck` | `boolean` | `true` | 是否開啟嚴格 CJK 字元寬度估算與文字方塊溢位預檢 |
| `maxSummaryBytes` | `number` | `8192` | 回傳給 Agent 的結構化摘要最大位元組數上限 |

## 安全與隔離邊界

- **宣告 `network:none`**：核心產生與版面校驗管線完全離線執行，不發出外部網路請求，亦不上傳文件內容。
- **隔離輸出目錄**：所有產生檔案皆受限於本機隔離輸出路徑，避免路徑穿越或誤覆蓋工作區外檔案。
- **摘要位元組上限**：受 `maxSummaryBytes` 約束，避免過長輸出佔用上下文視窗。

## 更多文檔與許可

- 市場展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截圖分鏡與驗收規範：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 授權條款：[LICENSE](LICENSE)
