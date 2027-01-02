<div align="center">

# dsh-officegen

**DSH 向けオフライン・純粋 JS Office ドキュメント生成プラグイン：決定論的パイプラインで PPTX / DOCX / XLSX / PDF をローカル生成し、CJK オーバーフロー事前検査とローカルプレビューを提供**

> Digital Staff Hub (DSH) `0.3.x / 0.4.x` 対応 · Node `^24.22.3 || >=26.13.1` · Cordis ID `perrylink-office-author`

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## 主な機能

- **4 形式の純粋 JS ローカル生成**：`office_create_pptx`、`office_create_docx`、`office_create_xlsx`、`office_create_pdf` により、クラウド API 不要で分離されたローカル出力ディレクトリへ直接生成します。
- **テーマトークンと図表埋め込み**：統一されたデザイン・トークンを適用でき、`dsh-chartforge` が出力した高解像度 PNG 図表をそのまま埋め込めます。
- **CJK 文字幅・オーバーフロー事前検査**：`office_validate_layout` で全角文字幅を見積もり、出力前にテキストボックスのあふれを検出します。
- **任意ローカル視覚プレビュー**：`office_render_preview` によりローカルの Typst または LibreOffice と連携して仕上がりを確認できます。

## クイックスタート

DSH プロファイルにプラグインをインストールします：

```bash
dsh plugin --profile <name> add dsh-officegen
```

DSH セッション内で `office_validate_layout` による事前検査を行ったうえで、`office_create_pptx` などの各生成ツールを呼び出して分離出力ディレクトリへ書き出します。

## ツール一覧

| ツール名 | 権限境界 | 説明 |
| :--- | :--- | :--- |
| `office_create_pptx` | ローカル分離書き込み | テーマトークンと図表埋め込み対応の PPTX を純粋 JS で生成 |
| `office_create_docx` | ローカル分離書き込み | 構造化された正式 DOCX ドキュメントを純粋 JS で生成 |
| `office_create_xlsx` | ローカル分離書き込み | 構造化された XLSX スプレッドシートを純粋 JS で生成 |
| `office_create_pdf` | ローカル分離書き込み | 決定論的な正式 PDF ドキュメントを純粋 JS で生成 |
| `office_validate_layout` | ローカル読み取り専用 | CJK 文字幅を見積もりテキストボックスのオーバーフローを事前検査 |
| `office_render_preview` | 任意ローカル CLI | ローカルの Typst または LibreOffice で視覚プレビューをレンダリング |

## 設定

| キー | 型 | デフォルト | 説明 |
| :--- | :--- | :--- | :--- |
| `enabled` | `boolean` | `true` | `dsh-officegen` プラグインツールの有効・無効を切り替え |
| `strictCjkOverflowCheck` | `boolean` | `true` | 厳格な CJK 文字幅見積もりとオーバーフロー事前検査を有効化 |
| `maxSummaryBytes` | `number` | `8192` | エージェントへ返す構造化サマリーの最大バイト数 |

## セキュリティと分離

- **`network:none` 宣言**：生成・検証の中核処理は完全にオフラインで動作し、外部通信やクラウド送信を行いません。
- **分離出力ディレクトリ**：すべての出力はローカルの分離ディレクトリ内に制限され、パストラバーサルを防ぎます。
- **出力サイズ上限**：`maxSummaryBytes` によりコンテキスト圧迫を防止します。

## ドキュメントとライセンス

- マーケット掲載文：[docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- スクリーンショット構成案：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：[LICENSE](LICENSE)
