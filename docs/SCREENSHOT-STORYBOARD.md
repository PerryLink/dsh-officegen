# dsh-officegen 市场实拍分镜草案（1440×900）

> 遵循零占位图红线：本文件仅用于规划实拍素材，在真实 `1440×900` 脱敏 PNG 落盘前，不在 11 语 README 中嵌入 `<img>` 标签。

## 计划拍摄 3 图清单（目标目录：`C:\dshcap\dsh-officegen\`）

1. **`01-pptx-and-docx-authoring.png`（主图：纯 JS 正式交付件生成）**
   - 场景：调用 `office_create_pptx` 与 `office_create_docx`，展示合成项目汇报演示文稿与 Word 报告的生成摘要及主题 Token 应用结果。
   - 脱敏检查：仅使用合成业务数据与相对路径。
2. **`02-cjk-overflow-check.png`（CJK 溢出预检报告）**
   - 场景：展示 `office_validate_layout` 检测中英文混排文本框宽度溢出的精确告警与修正前后对比。
   - 脱敏检查：确认无真实客户名称或内部文档正文。
3. **`03-xlsx-pdf-and-preview.png`（XLSX/PDF 生成与预览桥）**
   - 场景：展示 `office_create_xlsx`、`office_create_pdf` 及 `office_render_preview` 产出的本地预览摘要。
   - 脱敏检查：隐藏本机绝对用户目录路径。

## 本机采集与验收备忘

- 输出目录：`C:\dshcap\dsh-officegen\`，分辨率固定 `1440×900` PNG。
- 实拍并人工核验无敏感信息后，再统一回填至仓库 `docs/assets/` 及 11 语 README。
