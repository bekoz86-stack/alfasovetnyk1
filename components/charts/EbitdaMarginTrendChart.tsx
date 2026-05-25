import { CONSOLIDATED, GROUP_COMPANIES } from '../../data/rosagroholding'
import type { FsYear } from '../../data/rosagroholding'
import c from './ChartsCommon.module.css'
import s from './EbitdaMarginTrendChart.module.css'

const YEARS: FsYear[] = ['2023', '2024', '2025', '2026']
const BENCHMARK_PCT = 11.4

type Props = {
  entityId: 'consolidated' | string
}

export function EbitdaMarginTrendChart({ entityId }: Props) {
  const company =
    entityId === 'consolidated' ? null : GROUP_COMPANIES.find((c) => c.id === entityId)
  const pts = YEARS.map((y) => {
    const row = company ? company.fs[y] : CONSOLIDATED[y]
    const r = row.revenue
    const e = row.ebitda
    return r > 0 ? (e / r) * 100 : 0
  })
  const delta2524 = pts[2]! - pts[1]!
  const deltaSign = delta2524 >= 0 ? '+' : ''
  const max = Math.max(...pts, BENCHMARK_PCT, 15)
  const min = Math.min(...pts, BENCHMARK_PCT, 8)
  const span = max - min || 1
  const w = 320
  const h = 120
  const pad = 16

  const yFor = (p: number) => h - pad - ((p - min) / span) * (h - 2 * pad)
  const xFor = (i: number) => pad + (i * (w - 2 * pad)) / (pts.length - 1 || 1)

  const coords = pts.map((p, i) => `${xFor(i)},${yFor(p)}`)
  const d = `M ${coords.join(' L ')}`
  const benchY = yFor(BENCHMARK_PCT)

  return (
    <div className={c.chartCard}>
      <h3 className={c.chartTitle}>
        EBITDA margin (РСБУ)
        {company ? ` · ${company.name}` : ' · консолидация'}
      </h3>
      <p className={c.chartSub}>
        EBITDA / выручка, %. 2025 к 2024: {deltaSign}
        {delta2524.toFixed(1)} п.п. · бенчмарк отрасли {BENCHMARK_PCT}%
      </p>
      <svg
        key={entityId}
        className={s.svg}
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label="Линия EBITDA margin по годам"
      >
        <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke="#e4e8ee" strokeWidth="1" />
        <line
          x1={pad}
          y1={benchY}
          x2={w - pad}
          y2={benchY}
          stroke="#9aa5b3"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text x={w - pad - 2} y={benchY - 4} textAnchor="end" className={s.benchLabel}>
          {BENCHMARK_PCT}%
        </text>
        <path
          className={s.line}
          d={d}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {pts.map((p, i) => {
          const x = xFor(i)
          const y = yFor(p)
          return (
            <g key={`${entityId}-${YEARS[i]}`} className={s.point}>
              <circle cx={x} cy={y} r="4" fill="#fff" stroke="var(--color-brand)" strokeWidth="2" />
              <text x={x} y={y - 8} textAnchor="middle" className={s.pointLabel}>
                {p.toFixed(1)}%
              </text>
            </g>
          )
        })}
      </svg>
      <div className={s.labels}>
        {YEARS.map((y) => (
          <span key={y} className={c.mono}>
            {y}
            {y === '2026' ? '*' : ''}
          </span>
        ))}
      </div>
    </div>
  )
}
