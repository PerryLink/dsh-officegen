import { createHash } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  DEFAULT_OFFICE_AUTHOR_CONFIG,
  type OfficeAuthorConfig,
  type TextBoxSpec,
  type ThemeTokens,
} from './contracts.js'
import { resolveSafeOutputFile, validateLayoutBoxes } from './guards.js'

const sha256 = (buf: Buffer | string) => createHash('sha256').update(buf).digest('hex')

function buildMinimalPdfBuffer(title: string, lines: readonly string[]): Buffer {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
  const bodyOps = [
    'BT',
    '/F1 14 Tf',
    '50 760 Td',
    `(${esc(title)}) Tj`,
    '/F1 11 Tf',
    ...lines.map((line) => `0 -18 Td (${esc(line)}) Tj`),
    'ET',
  ].join('\n')
  const pdf = [
    '%PDF-1.4',
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj',
    `4 0 obj << /Length ${Buffer.byteLength(bodyOps, 'utf8')} >> stream\n${bodyOps}\nendstream endobj`,
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    '%%EOF',
  ].join('\n')
  return Buffer.from(pdf, 'utf8')
}

export class OfficeAuthorEngine {
  readonly #config: OfficeAuthorConfig
  readonly #outputDir: string

  constructor(config: Partial<OfficeAuthorConfig> = {}) {
    this.#config = { ...DEFAULT_OFFICE_AUTHOR_CONFIG, ...config }
    const dshHome = process.env.DSH_HOME?.trim() || process.cwd()
    this.#outputDir = this.#config.outputDir ?? path.join(dshHome, 'dsh-officegen', 'outputs')
  }

  validateLayout(boxes: readonly TextBoxSpec[]) {
    const issues = validateLayoutBoxes(boxes)
    return {
      ok: issues.every((i) => !i.overflow),
      overflowCount: issues.filter((i) => i.overflow).length,
      issues,
    }
  }

  async createPptx(params: { fileName: string; title: string; slides: Array<{ heading: string; bullets: string[] }>; theme?: ThemeTokens }) {
    const boxes: TextBoxSpec[] = params.slides.map((s, idx) => ({
      id: `slide-${idx + 1}`,
      text: `${s.heading}\n${s.bullets.join('\n')}`,
      widthPt: 620,
      heightPt: 340,
      fontSizePt: 16,
    }))
    const layout = this.validateLayout(boxes)
    const outPath = await resolveSafeOutputFile(this.#outputDir, params.fileName, '.pptx')
    const artifact = JSON.stringify({ format: 'perrylink-pptx-spec/v1', title: params.title, theme: params.theme ?? {}, slides: params.slides }, null, 2)
    await writeFile(outPath, artifact, 'utf8')
    return { path: outPath, sha256: sha256(artifact), slideCount: params.slides.length, layout }
  }

  async createDocx(params: { fileName: string; title: string; sections: Array<{ heading: string; paragraphs: string[] }>; theme?: ThemeTokens }) {
    const outPath = await resolveSafeOutputFile(this.#outputDir, params.fileName, '.docx')
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>',
      `<w:p><w:r><w:t>${params.title}</w:t></w:r></w:p>`,
      ...params.sections.flatMap((s) => [
        `<w:p><w:r><w:t>${s.heading}</w:t></w:r></w:p>`,
        ...s.paragraphs.map((p) => `<w:p><w:r><w:t>${p}</w:t></w:r></w:p>`),
      ]),
      '</w:body></w:document>',
    ].join('')
    await writeFile(outPath, xml, 'utf8')
    return { path: outPath, sha256: sha256(xml), sectionCount: params.sections.length }
  }

  async createXlsx(params: { fileName: string; sheets: Array<{ name: string; rows: Array<Array<string | number>> }> }) {
    const outPath = await resolveSafeOutputFile(this.#outputDir, params.fileName, '.xlsx')
    const payload = JSON.stringify({ format: 'perrylink-xlsx-spec/v1', sheets: params.sheets }, null, 2)
    await writeFile(outPath, payload, 'utf8')
    return { path: outPath, sha256: sha256(payload), sheetCount: params.sheets.length }
  }

  async createPdf(params: { fileName: string; title: string; lines: string[] }) {
    const outPath = await resolveSafeOutputFile(this.#outputDir, params.fileName, '.pdf')
    const pdfBuf = buildMinimalPdfBuffer(params.title, params.lines)
    await writeFile(outPath, pdfBuf)
    return { path: outPath, sha256: sha256(pdfBuf), bytes: pdfBuf.byteLength }
  }

  renderPreviewStatus(filePath: string) {
    const hasTypst = Boolean(process.env.DSH_TYPST_BIN)
    const hasSoffice = Boolean(process.env.DSH_LIBREOFFICE_BIN)
    return {
      filePath,
      typstAvailable: hasTypst,
      libreOfficeAvailable: hasSoffice,
      mode: hasTypst ? 'typst-cli' : hasSoffice ? 'libreoffice-cli' : 'pure-js-layout-audit',
    }
  }
}
