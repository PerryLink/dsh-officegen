<div align="center">

# dsh-officegen

**面向 DSH 的零网络、纯 JS Office 文档生成插件：以确定性管线本地生成 PPTX / DOCX / XLSX / PDF，内置 CJK 溢出预检与本地排版预览**

> 适配 Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 核心特性

- **四格式纯 JS 本地生成**：通过 `office_create_pptx`、`office_create_docx`、`office_create_xlsx` 与 `office_create_pdf` 直接在本地隔离输出目录生成结构化演示文稿、正式文档、电子表格与 PDF，无需云端 API。
- **主题令牌与图表嵌入**：支持统一的配色与排版令牌，并可直接嵌入 `dsh-chartforge` 导出的高分辨率 PNG 图表。
- **CJK 字符宽与文本框溢出预检**：通过 `office_validate_layout` 在落盘前估算中日韩全角字符宽度，提前拦截标题折行与文本框溢出。
- **可选本地视觉预览桥接**：通过 `office_render_preview` 可选调用本机 Typst 或 LibreOffice 渲染版面预览，便于交付前核对视觉效果。

## 快速开始

将插件安装到你的 DSH Profile：

```bash
dsh plugin --profile <name> add dsh-officegen
```

在 DSH 对话中向助手发出本地生成或版面校验请求，例如先使用 `office_validate_layout` 预检大纲与 CJK 文本容量，再调用 `office_create_pptx` 或 `office_create_docx` 输出文件至隔离输出目录。

## 工具清单

| 工具名称 | 权限边界 | 说明 |
| :--- | :--- | :--- |
| `office_create_pptx` | 本地隔离目录写入 | 纯 JS 生成带主题令牌与图表嵌入的 PPTX 演示文稿 |
| `office_create_docx` | 本地隔离目录写入 | 纯 JS 生成结构化正式 DOCX 文档 |
| `office_create_xlsx` | 本地隔离目录写入 | 纯 JS 生成包含多表与样式的 XLSX 电子表格 |
| `office_create_pdf` | 本地隔离目录写入 | 纯 JS 生成确定性正式 PDF 文档 |
| `office_validate_layout` | 本地只读 | 估算 CJK 字符宽度并预检文本框溢出风险 |
| `office_render_preview` | 可选本地 CLI | 桥接本机 Typst 或 LibreOffice 渲染版面视觉预览 |

## 配置说明

| 键 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | 是否启用 `dsh-officegen` 插件与文档生成工具 |
| `strictCjkOverflowCheck` | `boolean` | `true` | 是否开启严格 CJK 字符宽度估算与文本框溢出预检 |
| `maxSummaryBytes` | `number` | `8192` | 返回给 Agent 的结构化摘要最大字节数上限 |

## 安全与隔离边界

- **声明 `network:none`**：核心生成与校验管线完全离线运行，不发起任何外部网络请求，也不上传文档内容至第三方服务。
- **隔离输出目录**：所有生成文件均受限于本地隔离输出路径，避免路径穿越或覆盖工作区外文件。
- **严格输出截断**：受 `maxSummaryBytes` 约束，避免冗长元数据撑爆上下文窗口。

## 更多文档与许可

- 市场展示文案：[docs/MARKET-zh.md](docs/MARKET-zh.md) · [docs/MARKET-en.md](docs/MARKET-en.md)
- 截图分镜与验收规范：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 许可协议：[LICENSE](LICENSE)
