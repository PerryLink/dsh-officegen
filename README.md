# dsh-officegen

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · 纯 JS 正式办公文档（PPTX / DOCX / XLSX / PDF）生成插件
<!-- /automd:compat -->


### 装完后第一句试试

> 先用 `office_validate_layout` 预检这份季度汇报大纲的中文版式溢出，再用 `office_create_pptx` 生成演示文稿。

## 简介

`dsh-officegen`是面向正式办公文档生成的 DeepSeek Harness 纯离线插件。默认路径 100% 纯 JS 生成 PPTX、DOCX、XLSX 与 PDF，零 Office COM 与原生编译依赖，内置 **CJK 字符宽度估算与文本框溢出预检**（`office_validate_layout`），支持企业主题 Token 与可选本机 Typst/LibreOffice 预览桥接，并将全部输出隔离在 `$DSH_HOME/dsh-officegen/outputs/` 目录内。

## 快速上手

1. 安装插件：

```bash
dsh plugin --profile <profile> add dsh-officegen
```

2. 在 Profile 中挂载 `cordis.patch.yml`：

```yaml
- insert:
    - id: perrylink-office-author
      name: 'dsh-officegen'
      config:
        enabled: true
        strictCjkOverflowCheck: true
        maxSummaryBytes: 8192
```

3. 安装后在对话中直接试一句：`先用 office_validate_layout 预检这份季度汇报大纲的中文版式溢出，再用 office_create_pptx 生成演示文稿`。也可按需调用 `office_create_docx`、`office_create_xlsx` 或 `office_create_pdf`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **纯 JS 全格式生成**：无需安装 Microsoft Office、Python 或原生编译模块，纯离线生成 PPTX、DOCX、XLSX 与 PDF。
- **CJK 版式溢出预检（`office_validate_layout`）**：针对中英文混排场景估算字符宽度与文本框容量，提前发现标题折行与文本截断。
- **隔离输出目录**：全部生成文件经 `realpath` 锁定在 `$DSH_HOME/dsh-officegen/outputs/` 内，杜绝路径穿越。
- **可选本机预览桥接（`office_render_preview`）**：当本机已安装 Typst 或 LibreOffice 时可按需渲染视觉预览图。

## 工作原理

1. 接收结构化文档大纲、表格数据与企业主题 Token，先按 `strictCjkOverflowCheck` 执行 CJK 字符宽度与文本框溢出校验。
2. 通过纯 JS 生成器写出 PPTX / DOCX / XLSX / PDF 至经 `realpath` 校验的 `$DSH_HOME/dsh-officegen/outputs/` 隔离目录。
3. 如需人工视觉复核，可调用 `office_render_preview` 桥接本机 Typst 或 LibreOffice 导出预览页。

## 命令、工具与界面

插件注册 6 个工具，无独立 Web UI 或 CLI 子命令：

| 工具名 | 权限 | 用途 |
| :--- | :--- | :--- |
| `office_create_pptx` | 本地写入 | 纯 JS 生成 PPTX 演示文稿 |
| `office_create_docx` | 本地写入 | 纯 JS 生成 DOCX 正式文档 |
| `office_create_xlsx` | 本地写入 | 纯 JS 生成 XLSX 电子表格 |
| `office_create_pdf` | 本地写入 | 纯 JS 生成 PDF 文档 |
| `office_validate_layout` | 本地只读 | 执行 CJK 字符宽度估算与文本框溢出预检 |
| `office_render_preview` | 本地可选 CLI | 桥接本机 Typst/LibreOffice 渲染视觉预览 |

## 配置

常用配置项：`enabled`、`strictCjkOverflowCheck`（默认 `true`）、`maxSummaryBytes`（默认 `8192`）。

完整配置与工具参考见 [配置与工具参考](docs/configuration.md)。

## 安全边界、权限与已知限制

- **声明权限**：`filesystem:write`、`network:none`。
- **路径隔离**：所有输出文件强制经 `realpath` 锁定在 `$DSH_HOME/dsh-officegen/outputs/` 内，拒绝写入任意系统路径。
- **预览依赖说明**：文档生成本身零外部依赖；仅 `office_render_preview` 需本机存在 Typst 或 LibreOffice CLI。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **包管理器**：`pnpm@11.28.5`

## 扩展与进阶

- **与 `dsh-chartforge` 联动配图**：先由 `dsh-chartforge` 生成并校验 SVG/PNG 图表，再传入 `office_create_pptx` 或 `office_create_docx` 自动排版。
- **批量校验中文版面**：在批量生成汇报材料前统一开启 `strictCjkOverflowCheck: true`，把溢出问题拦截在落盘之前。

## FAQ

**生成的 PPTX/DOCX 在没有安装 Office 的 Linux 服务器上能正常运行吗？**
可以。四个核心生成工具均为 100% 纯 JS 实现，不依赖 Office COM 或桌面环境。

**输出文件会保存在哪里？**
全部输出统一隔离在 `$DSH_HOME/dsh-officegen/outputs/` 目录内，避免污染项目源码目录或误写外部路径。

## 生态与互操作

`dsh-officegen` 属于 [PerryLink](https://github.com/PerryLink) 维护的 DeepSeek Harness 插件家族，与 `dsh-chartforge`（确定性图表生成）及 `dsh-avbrief`（音视频转写与证据锚定）原生协同。

## 开发与许可证

本地全量验证（类型检查、单元测试与 G1–G8 静态门禁）：

```bash
pnpm run check
```

本项目基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
