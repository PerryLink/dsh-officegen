export interface ThemeTokens {
  brandName?: string
  primaryColor?: string
  accentColor?: string
  headerText?: string
  fontFamily?: string
}

export interface TextBoxSpec {
  id: string
  text: string
  widthPt: number
  heightPt: number
  fontSizePt: number
  lineHeight?: number
}

export interface LayoutIssue {
  boxId: string
  estimatedLines: number
  maxLines: number
  overflow: boolean
  suggestion?: string
}

export interface OfficeAuthorConfig {
  enabled: boolean
  strictCjkOverflowCheck: boolean
  maxSummaryBytes: number
  outputDir?: string
}

export const DEFAULT_OFFICE_AUTHOR_CONFIG: OfficeAuthorConfig = {
  enabled: true,
  strictCjkOverflowCheck: true,
  maxSummaryBytes: 8192,
}

export class OfficeAuthorError extends Error {
  readonly code: string
  constructor(code: string, message: string) {
    super(`${code}: ${message}`)
    this.name = 'OfficeAuthorError'
    this.code = code
  }
}
