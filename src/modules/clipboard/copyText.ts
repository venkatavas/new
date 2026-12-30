export type CopyResult =
  | { ok: true }
  | { ok: false; reason: 'denied' | 'unsupported' }

export async function copyText(value: string): Promise<CopyResult> {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
    return { ok: false, reason: 'unsupported' }
  }
  try {
    await navigator.clipboard.writeText(value)
    return { ok: true }
  } catch {
    return { ok: false, reason: 'denied' }
  }
}
