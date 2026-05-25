import { CONSOLIDATED, GROUP_COMPANIES } from '../../data/rosagroholding'
import type { FsYear } from '../../data/rosagroholding'
import { formatRub } from '../../lib/formatRub'
import c from './ChartsCommon.module.css'
import s from './RevenueEbitdaYearsChart.module.css'

const YEARS: FsYear[] = ['2023', '2024', '2025', '2026']

type Props = {
  entityId: 'consolidated' | string
}

export function RevenueEbitdaYearsChart({ entityId }: Props) {
  const company =
    entityId === 'consolidated' ? null : GROUP_COMPANIES.find((c) => c.id === entityId)
  const rev = YEARS.map((y) =>
    company ? company.fs[y].revenue : CONSOLIDATED[y].revenue,
  )
  const ebitda = YEARS.map((y) =>
    company ? company.fs[y].ebitda : CONSOLIDATED[y].ebitda,
  )
  const maxR = Math.max(...rev, 1)
  const maxE = Math.max(...ebitda, 1)

  return (
    <div className={c.chartCard}>
      <h3 className={c.chartTitle}>
        Выручка и EBITDA
        {company ? ` · ${company.name}` : ' · консолидация группы'}
      </h3>
      <p className={c.chartSub}>
        <strong>РСБУ</strong>, млн ₽. 2026 — прогноз сервиса (не аудирован). Дрилл-даун на юрлицо
        настраивается панелью выше.
      </p>
      <div className={s.grid} key={entityId}>
        {YEARS.map((y, i) => (
          <div key={`${entityId}-${y}`} className={s.col}>
            <div className={s.bars}>
              <div
                className={s.barRev}
                style={{ height: `${Math.round((rev[i]! / maxR) * 100)}%` }}
                title={`Выручка ${y}: ${rev[i]}`}
              />
              <div
                className={s.barEbitda}
                style={{ height: `${Math.round((ebitda[i]! / maxE) * 100)}%` }}
                title={`EBITDA ${y}: ${ebitda[i]}`}
              />
            </div>
            <div className={s.lab}>
              {y}
              {y === '2026' ? '*' : ''}
            </div>
            <div className={`${s.vals} ${c.mono}`}>
              <span>{formatRub(rev[i]!, 0)}</span>
              <span className={s.muted}>{formatRub(ebitda[i]!, 0)}</span>
            </div>
          </div>
        ))}
      </div>
      <div className={c.legend}>
        <span>
          <i style={{ background: 'var(--color-brand)' }} />
          Выручка
        </span>
        <span>
          <i style={{ background: '#0b1f35' }} />
          EBITDA
        </span>
      </div>
    </div>
  )
}
