# dsh-officegen — 纯 JS 办公交付件生成

## 为什么需要它

在无 Office COM 组件或跨平台环境下生成正式 PPTX、DOCX、XLSX、PDF 交付件时，常见痛点是依赖重量级桌面套件且中英文混排极易超出文本框边界。`dsh-officegen` 以纯 JS 离线生成四类正式办公文件，内置 CJK 字符宽度估算与版面溢出预检、企业主题 Token，并支持可选桥接本机 Typst 或 LibreOffice 渲染预览。

## 核心能力

- **四类正式交付件纯 JS 生成**：提供 `office_create_pptx`、`office_create_docx`、`office_create_xlsx`、`office_create_pdf`，零 Office COM 依赖、零网络外联。
- **CJK 版面溢出预检（`office_validate_layout`）**：启用 `strictCjkOverflowCheck` 后提前测算中英文混排宽度与折行，防止交付文档出现截断或重叠。
- **企业主题与图表联动**：内置企业主题 Token，支持直接嵌入 `dsh-chartforge` 导出的高清 PNG/SVG 图表。
- **可选本机预览桥（`office_render_preview`）**：需要视觉复核时可调用本机已安装的 Typst 或 LibreOffice 渲染预览图。

## 安全与边界

- **零网络外联与隔离输出目录**：`network:none`，所有文件写入限定在隔离输出目录内，不上传任何文档内容。
- **有界摘要输出**：工具返回受 `maxSummaryBytes`（默认 `8192` 字节）约束（G8）。
- **兼容范围**：适配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` 与 Node `^24.22.3 || >=26.13.1`。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-officegen
```

更多配置细节见 [docs/configuration.md](configuration.md)。
