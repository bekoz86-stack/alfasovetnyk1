import { GROUP_COMPANIES } from '../data/rosagroholding'

/** Линейное отображение value в [0, pixelRange] при домене [min, max]. */
export function linearScale(
  value: number,
  min: number,
  max: number,
  pixelRange: number,
): number {
  if (max <= min) return value >= max ? pixelRange : 0
  const t = (value - min) / (max - min)
  return Math.round(Math.max(0, Math.min(1, t)) * pixelRange)
}

/** Округление верхней границы оси (млн ₽). */
export function niceAxisMax(max: number): number {
  if (max <= 0) return 1
  const magnitude = 10 ** Math.floor(Math.log10(max))
  const normalized = max / magnitude
  const nice =
    normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10
  return nice * magnitude
}

/** Деления оси Y: 0 … max (4 шага). */
export function axisTicks(max: number, steps = 4): number[] {
  const top = niceAxisMax(max)
  const out: number[] = []
  for (let i = 0; i <= steps; i++) {
    out.push(Math.round((top * i) / steps))
  }
  return out
}

function groupRevenue2025Total(): number {
  return GROUP_COMPANIES.reduce((s, c) => s + c.fs['2025'].revenue, 0)
}

/** Коэффициент масштаба по доле выручки 2025 (как в getCard51Series). */
export function entityScaleFactor(entityId: 'consolidated' | string): number {
  if (entityId === 'consolidated') return 1
  const co = GROUP_COMPANIES.find((c) => c.id === entityId)
  const total = groupRevenue2025Total()
  if (!co || total <= 0) return 1
  const share = co.fs['2025'].revenue / total
  return Math.max(0.05, Math.min(1.15, share ** 0.42))
}

export function scaleNumericSeries(values: number[], entityId: 'consolidated' | string): number[] {
  const f = entityScaleFactor(entityId)
  return values.map((v) => Math.round(v * f))
}
