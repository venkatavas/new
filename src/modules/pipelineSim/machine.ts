export type PipelineMode = 'groq' | 'fallback' | 'outliers' | 'reports'

export interface PipelineModeSpec {
  id: PipelineMode
  label: string
  glyph: '●' | '↺' | '▲' | '■'
  tone: 'ok' | 'accent' | 'warn' | 'info'
  statusText: string
  summary: string
  activeStageIds: readonly string[]
  highlightMetricKey: 'records' | 'wards' | 'critical' | 'illiteracy' | 'runtime'
}

export interface PipelineStage {
  id: string
  index: string
  title: string
  sublabel: string
  meta: string
}

export const PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    id: 'ingest',
    index: '01',
    title: 'Ingestion',
    sublabel: '5 CSV datasets',
    meta: '687 records',
  },
  {
    id: 'clean',
    index: '02',
    title: 'Cleaning',
    sublabel: 'Null & dedup gate',
    meta: 'Schema verified',
  },
  {
    id: 'transform',
    index: '03',
    title: 'Transform',
    sublabel: 'Ward aggregation',
    meta: '630+ ward units',
  },
  {
    id: 'insights',
    index: '04',
    title: 'Insights & ML',
    sublabel: 'Groq or pure-Python',
    meta: '5-cluster ML',
  },
  {
    id: 'reports',
    index: '05',
    title: 'Reports',
    sublabel: 'HTML · JSON · MD · CSV',
    meta: '< 5 min runtime',
  },
] as const

export const PIPELINE_MODES: Readonly<Record<PipelineMode, PipelineModeSpec>> = {
  groq: {
    id: 'groq',
    label: 'Groq Active',
    glyph: '●',
    tone: 'ok',
    statusText: 'Groq Active · llama-3.3-70b-versatile',
    summary: 'Primary path: all 5 agents run in sequence, sending aggregated ward statistics to Groq for narrative synthesis.',
    activeStageIds: ['ingest', 'clean', 'transform', 'insights', 'reports'],
    highlightMetricKey: 'records',
  },
  fallback: {
    id: 'fallback',
    label: 'Local Fallback',
    glyph: '↺',
    tone: 'accent',
    statusText: 'LLM Offline · Pure-Python Fallback',
    summary: 'Graceful degradation: when the LLM API is unreachable, stage 04 bypasses Groq and builds complete reports from local statistical math.',
    activeStageIds: ['ingest', 'clean', 'transform', 'insights', 'reports'],
    highlightMetricKey: 'runtime',
  },
  outliers: {
    id: 'outliers',
    label: 'IQR Outliers',
    glyph: '▲',
    tone: 'warn',
    statusText: 'IQR Outlier Scan · 29 critical wards',
    summary: 'Anomaly pass on the Khammam sample surfaces 29 critical wards and a 59.7% female illiteracy rate via interquartile-range bounds.',
    activeStageIds: ['transform', 'insights', 'reports'],
    highlightMetricKey: 'critical',
  },
  reports: {
    id: 'reports',
    label: 'Report Output',
    glyph: '■',
    tone: 'info',
    statusText: 'Bundle Ready · HTML, JSON, MD, CSV',
    summary: 'Final export writes human-readable HTML/Markdown briefs and machine-readable JSON/CSV tables with per-dataset backups.',
    activeStageIds: ['reports'],
    highlightMetricKey: 'wards',
  },
}

export const PIPELINE_MODE_ORDER: readonly PipelineMode[] = ['groq', 'fallback', 'outliers', 'reports']

export const SAMPLE_METRICS = [
  { key: 'records', label: 'Records', value: '687' },
  { key: 'wards', label: 'Ward units', value: '630+' },
  { key: 'critical', label: 'Critical wards', value: '29' },
  { key: 'illiteracy', label: 'Female illiteracy', value: '59.7%' },
  { key: 'runtime', label: 'Runtime', value: '< 5 min' },
] as const

export function parsePipelineMode(raw: string | null): PipelineMode {
  if (raw && Object.hasOwn(PIPELINE_MODES, raw)) {
    return raw as PipelineMode
  }
  return 'groq'
}
