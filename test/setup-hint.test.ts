import test from 'node:test'
import assert from 'node:assert/strict'
import { apply } from '../lib/index.js'

test('office_render_preview returns structured setupHint when Typst and LibreOffice CLIs are unset', async () => {
  const prevTypst = process.env.DSH_TYPST_BIN
  const prevSoffice = process.env.DSH_LIBREOFFICE_BIN
  delete process.env.DSH_TYPST_BIN
  delete process.env.DSH_LIBREOFFICE_BIN
  try {
    const registered: Array<{ name: string; execute: (args: Record<string, unknown>) => Promise<any> }> = []
    await apply({
      tools: { register: (t: any) => registered.push(t) },
    } as never)

    const previewTool = registered.find((t) => t.name === 'office_render_preview')
    assert.ok(previewTool, 'office_render_preview should be registered')

    const result = await previewTool.execute({ filePath: 'demo.docx' })
    assert.equal(result.mode, 'pure-js-layout-audit')
    assert.equal(result.setupHint?.code, 'E_OFFICEGEN_NO_PREVIEW_CLI')
    assert.match(result.setupHint?.nextAction ?? '', /DSH_TYPST_BIN/)
  } finally {
    if (prevTypst !== undefined) process.env.DSH_TYPST_BIN = prevTypst
    if (prevSoffice !== undefined) process.env.DSH_LIBREOFFICE_BIN = prevSoffice
  }
})
