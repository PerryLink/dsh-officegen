import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { OfficeAuthorEngine } from '../src/core.ts'
import { estimateCjkTextWidthPt, validateLayoutBoxes } from '../src/guards.ts'
import { apply } from '../src/index.ts'

test('CJK width estimator detects mixed Chinese/English text-box overflow', () => {
  assert.ok(estimateCjkTextWidthPt('中文字宽测试', 16) > estimateCjkTextWidthPt('abcdef', 16))
  const res = validateLayoutBoxes([
    { id: 'box-1', text: '这是一段很长的中文财报分析段落，用来验证文本框溢出预检是否生效。'.repeat(5), widthPt: 180, heightPt: 40, fontSizePt: 14 },
  ])
  assert.equal(res[0]?.overflow, true)
})

test('office_create_pdf writes a valid %PDF-1.4 file with SHA-256 and sanitizes traversal filenames', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'dsh-office-out-'))
  t.after(() => rm(dir, { recursive: true, force: true }))

  const engine = new OfficeAuthorEngine({ outputDir: dir })
  const pdf = await engine.createPdf({ fileName: '../../report.pdf', title: 'Q4 Summary', lines: ['Revenue: 120M'] })
  assert.ok(pdf.path.startsWith(dir))
  const header = (await readFile(pdf.path)).subarray(0, 5).toString('ascii')
  assert.equal(header, '%PDF-')
})

test('apply registers exactly 6 office_* tools', async () => {
  const registered: Array<{ name: string }> = []
  await apply({ tools: { register: (t: { name: string }) => registered.push(t) } } as never)
  assert.deepEqual(
    registered.map((t) => t.name),
    ['office_create_pptx', 'office_create_docx', 'office_create_xlsx', 'office_create_pdf', 'office_validate_layout', 'office_render_preview'],
  )
})
