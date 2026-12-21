import { mkdir, realpath } from 'node:fs/promises'
import path from 'node:path'
import { OfficeAuthorError, type LayoutIssue, type TextBoxSpec } from './contracts.js'

const CJK_REGEX = /[\u3000-\u9fff\uf900-\ufaff\uff00-\uffef]/

/** Estimates rendered width in pt for mixed CJK + Latin strings. */
export function estimateCjkTextWidthPt(text: string, fontSizePt: number): number {
  let width = 0
  for (const ch of text) {
    width += CJK_REGEX.test(ch) ? fontSizePt * 1.0 : fontSizePt * 0.55
  }
  return width
}

export function validateLayoutBoxes(boxes: readonly TextBoxSpec[]): LayoutIssue[] {
  return boxes.map((box) => {
    const lineHeightPt = box.fontSizePt * (box.lineHeight ?? 1.3)
    const maxLines = Math.max(1, Math.floor(box.heightPt / lineHeightPt))
    const paragraphs = box.text.split(/\r?\n/)
    let estimatedLines = 0
    for (const para of paragraphs) {
      const w = estimateCjkTextWidthPt(para, box.fontSizePt)
      estimatedLines += Math.max(1, Math.ceil(w / Math.max(box.fontSizePt, box.widthPt)))
    }
    const overflow = estimatedLines > maxLines
    return {
      boxId: box.id,
      estimatedLines,
      maxLines,
      overflow,
      suggestion: overflow ? `Reduce copy or lower fontSizePt from ${box.fontSizePt}pt to fit <=${maxLines} lines` : undefined,
    }
  })
}

export async function resolveSafeOutputFile(outputDir: string, fileName: string, expectedExt: string): Promise<string> {
  await mkdir(outputDir, { recursive: true })
  const canonDir = await realpath(path.resolve(outputDir))
  const safeBase = path.basename(fileName).replace(/[^a-zA-Z0-9._\-\u4e00-\u9fff]/g, '_')
  if (!safeBase || safeBase === '.' || safeBase === '..') {
    throw new OfficeAuthorError('E_OFFICE_INVALID_FILENAME', `Invalid output filename: ${fileName}`)
  }
  const finalName = safeBase.toLowerCase().endsWith(expectedExt) ? safeBase : `${safeBase}${expectedExt}`
  const target = path.resolve(canonDir, finalName)
  const normDir = process.platform === 'win32' ? canonDir.toLowerCase() : canonDir
  const normTarget = process.platform === 'win32' ? target.toLowerCase() : target
  if (!normTarget.startsWith(`${normDir}${path.sep}`)) {
    throw new OfficeAuthorError('E_OFFICE_PATH_TRAVERSAL', `Output path escapes outputDir: ${fileName}`)
  }
  return target
}

export function clampSummary(text: string, maxBytes = 8192): string {
  if (Buffer.byteLength(text, 'utf8') <= maxBytes) return text
  const suffix = '\n...[truncated to <=8 KB budget]'
  return Buffer.from(text, 'utf8').subarray(0, maxBytes - Buffer.byteLength(suffix, 'utf8')).toString('utf8') + suffix
}
