# dsh-officegen 配置与工具参考

本文件收录 `dsh-officegen`（Cordis Row ID：`perrylink-office-author`）的完整配置项、安全边界与 6 个工具说明。

## 插件配置（`cordis.patch.yml`）

```yaml
- insert:
    - id: perrylink-office-author
      name: 'dsh-officegen'
      config:
        enabled: true
        strictCjkOverflowCheck: true
        maxSummaryBytes: 8192
```

| 键名 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | 是否启用本插件。 |
| `strictCjkOverflowCheck` | `boolean` | `true` | 开启严格的 CJK 字符宽度估算与文本框溢出预检，提前暴露中英文混排溢出。 |
| `maxSummaryBytes` | `number` | `8192` | 单次工具返回摘要的最大字节数上限（G8）。 |

## 工具清单（6 个）

| 工具名 | 访问权限 | 说明 |
| :--- | :--- | :--- |
| `office_create_pptx` | 本地写入（隔离输出目录） | 纯 JS 生成 PPTX 演示文稿，支持主题 Token 与图表嵌入。 |
| `office_create_docx` | 本地写入（隔离输出目录） | 纯 JS 生成 DOCX 正式办公文档。 |
| `office_create_xlsx` | 本地写入（隔离输出目录） | 纯 JS 生成 XLSX 电子表格。 |
| `office_create_pdf` | 本地写入（隔离输出目录） | 纯 JS 生成 PDF 正式文档。 |
| `office_validate_layout` | 本地只读 | 执行 CJK 字符宽度估算与文本框溢出预检，提前发现中英文混排越界。 |
| `office_render_preview` | 本地可选 CLI | 可选桥接本机 Typst 或 LibreOffice 渲染文档预览图。 |
