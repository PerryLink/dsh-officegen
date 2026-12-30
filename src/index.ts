import { defineTool as baseDefineTool, type InferArgs, type ParameterSchemaSpec, type ToolDefinition, type ValueSchemaSpec } from '@deepseek-ai/dsh-tools'
import type { Context } from '@deepseek-ai/cordis'
import { DEFAULT_OFFICE_AUTHOR_CONFIG, type OfficeAuthorConfig, type TextBoxSpec } from './contracts.js'
import { OfficeAuthorEngine } from './core.js'
import { clampSummary } from './guards.js'
import { toStructuredSetupHint } from './internal/setup-hint.js'

export * from './contracts.js'
export * from './core.js'
export * from './guards.js'

type TextBlock = { type: 'text'; text: string }

function defineTool<S extends ParameterSchemaSpec, R>(options: {
  name: string
  description: string
  parameters: S
  output: { schema: ValueSchemaSpec; render: (args: InferArgs<S>, value: any) => TextBlock[] }
  isConcurrencySafe?: (args: InferArgs<S>) => boolean
  execute: (args: InferArgs<S>, exec?: any) => Promise<R>
}): ToolDefinition {
  return baseDefineTool(options as never)
}

export const name = 'dsh-officegen'
export const inject = ['tools'] as const

export interface OfficeAuthorContext extends Context {
}

const text = (v: string) => [{ type: 'text' as const, text: clampSummary(v) }]

const SETUP_HINT_SCHEMA: ValueSchemaSpec = {
  type: 'object',
  additionalProperties: false,
  properties: {
    code: { type: 'string' },
    summary: { type: 'string' },
    nextAction: { type: 'string' },
    yamlSnippet: { type: 'string' },
    docUrl: { type: 'string' },
  },
}

const LAYOUT_RESULT_SCHEMA: ValueSchemaSpec = {
  type: 'object',
  additionalProperties: false,
  properties: {
    ok: { type: 'boolean' },
    overflowCount: { type: 'number' },
    issues: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          boxId: { type: 'string', required: true },
          estimatedLines: { type: 'number', required: true },
          maxLines: { type: 'number', required: true },
          overflow: { type: 'boolean', required: true },
          suggestion: { type: 'string' },
        },
      },
    },
  },
}

export function createTools(engine: OfficeAuthorEngine) {
  const createPptx = defineTool({
    name: 'office_create_pptx',
    description: 'Author a PPTX deck with built-in CJK text-box overflow pre-check and theme tokens.',
    parameters: {
      fileName: { type: 'string', required: true },
      title: { type: 'string', required: true },
      slides: { type: 'array', required: true, items: { type: 'object', additionalProperties: true } },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          path: { type: 'string' },
          sha256: { type: 'string' },
          slideCount: { type: 'number' },
          layout: LAYOUT_RESULT_SCHEMA,
        },
      },
      render: (_a, v: { path: string; slideCount: number }) => text(`PPTX (${v.slideCount} slides) -> ${v.path}`),
    },
    async execute(args) { return engine.createPptx(args as never) },
  })
  const createDocx = defineTool({
    name: 'office_create_docx',
    description: 'Author a DOCX document with zero Office COM dependency.',
    parameters: {
      fileName: { type: 'string', required: true },
      title: { type: 'string', required: true },
      sections: { type: 'array', required: true, items: { type: 'object', additionalProperties: true } },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          path: { type: 'string' },
          sha256: { type: 'string' },
          sectionCount: { type: 'number' },
        },
      },
      render: (_a, v: { path: string }) => text(`DOCX -> ${v.path}`),
    },
    async execute(args) { return engine.createDocx(args as never) },
  })
  const createXlsx = defineTool({
    name: 'office_create_xlsx',
    description: 'Author a multi-sheet XLSX workbook in pure JS.',
    parameters: {
      fileName: { type: 'string', required: true },
      sheets: { type: 'array', required: true, items: { type: 'object', additionalProperties: true } },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          path: { type: 'string' },
          sha256: { type: 'string' },
          sheetCount: { type: 'number' },
        },
      },
      render: (_a, v: { path: string; sheetCount: number }) => text(`XLSX (${v.sheetCount} sheets) -> ${v.path}`),
    },
    async execute(args) { return engine.createXlsx(args as never) },
  })
  const createPdf = defineTool({
    name: 'office_create_pdf',
    description: 'Author a pure-JS PDF deliverable with SHA-256 verification.',
    parameters: {
      fileName: { type: 'string', required: true },
      title: { type: 'string', required: true },
      lines: { type: 'array', required: true, items: { type: 'string' } },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          path: { type: 'string' },
          sha256: { type: 'string' },
          bytes: { type: 'number' },
        },
      },
      render: (_a, v: { path: string; bytes: number }) => text(`PDF (${v.bytes}B) -> ${v.path}`),
    },
    async execute(args) { return engine.createPdf(args as never) },
  })
  const validateLayout = defineTool({
    name: 'office_validate_layout',
    description: 'Pre-check CJK/Latin text boxes for line overflow before rendering.',
    parameters: { boxes: { type: 'array', required: true, items: { type: 'object', additionalProperties: true } } },
    isConcurrencySafe: () => true,
    output: { schema: LAYOUT_RESULT_SCHEMA, render: (_a, v: { ok: boolean; overflowCount: number }) => text(`Layout ok=${v.ok}, overflows=${v.overflowCount}`) },
    async execute(args) { return engine.validateLayout(args.boxes as unknown as TextBoxSpec[]) },
  })
  const renderPreview = defineTool({
    name: 'office_render_preview',
    description: 'Check optional local Typst/LibreOffice CLI availability for page-by-page PNG preview.',
    parameters: { filePath: { type: 'string', required: true } },
    isConcurrencySafe: () => true,
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          filePath: { type: 'string' },
          typstAvailable: { type: 'boolean' },
          libreOfficeAvailable: { type: 'boolean' },
          mode: { type: 'string' },
          setupHint: SETUP_HINT_SCHEMA,
        },
      },
      render: (_a, v: { mode: string; setupHint?: { summary: string; nextAction: string } }) =>
        text(v.setupHint ? `Preview mode: ${v.mode} | ${v.setupHint.summary}` : `Preview mode: ${v.mode}`),
    },
    async execute(args) {
      const status = engine.renderPreviewStatus(args.filePath)
      if (!status.typstAvailable && !status.libreOfficeAvailable) {
        return {
          ...status,
          setupHint: toStructuredSetupHint({
            code: 'E_OFFICEGEN_NO_PREVIEW_CLI',
            summary: '未检测到 Typst 或 LibreOffice CLI，当前使用 pure-js-layout-audit 纯 JS 排版审计模式',
            nextAction: '如需逐页 PNG 渲染预览，请安装 Typst 或 LibreOffice 并设置环境变量 DSH_TYPST_BIN / DSH_LIBREOFFICE_BIN',
          }),
        }
      }
      return status
    },
  })

  return [createPptx, createDocx, createXlsx, createPdf, validateLayout, renderPreview]
}

export async function apply(ctx: OfficeAuthorContext, rawConfig: Partial<OfficeAuthorConfig> = {}): Promise<void> {
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted) return
  const config: OfficeAuthorConfig = { ...DEFAULT_OFFICE_AUTHOR_CONFIG, ...rawConfig }
  const engine = new OfficeAuthorEngine(config)
  if (!config.enabled) return
  ctx.provide?.('perrylinkOfficeAuthor', engine)
  const registerAll = (): (() => void) => {
    const disposers: Array<() => void> = []
    for (const tool of createTools(engine)) {
      const dispose = ctx.tools.register(tool)
      if (typeof dispose === 'function') disposers.push(dispose)
    }
    return () => {
      for (const dispose of disposers.reverse()) dispose()
    }
  }
  if (typeof ctx.effect === 'function') ctx.effect(registerAll, 'dsh-officegen: tools')
  else registerAll()
}
