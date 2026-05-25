import { GROUP_COMPANIES } from '../../data/rosagroholding'
import { formatRub } from '../../lib/formatRub'
import c from './ChartsCommon.module.css'
import s from './RevenueByCompanyBarChart.module.css'

type Props = {
  selectedEntityId?: 'consolidated' | string
}

export function RevenueByCompanyBarChart({ selectedEntityId = 'consolidated' }: Props) {
  const sorted = [...GROUP_COMPANIES].sort(
    (a, b) => b.fs['2025'].revenue - a.fs['2025'].revenue,
  )
  const max = sorted[0]?.fs['2025'].revenue ?? 1

  return (
    <div className={c.chartCard}>
      <h3 className={c.chartTitle}>Выручка 2025 по юрлицам (РСБУ)</h3>
      <p className={c.chartSub}>
        До устранения внутригрупповых оборотов. Выделение соответствует выбранному дрілл-дауну.
      </p>
      <div className={s.list}>
        {sorted.map((co) => {
          const r = co.fs['2025'].revenue
          const w = Math.round((r / max) * 100)
          return (
            <div
              key={co.id}
              className={`${s.row} ${selectedEntityId === co.id ? s.rowSelected : ''}`}
            >
              <div className={s.name} title={co.name}>
                {co.name}
              </div>
              <div className={s.track}>
                <div className={s.fill} style={{ width: `${w}%` }} />
              </div>
              <div className={`${s.num} ${c.mono}`}>{formatRub(r, 0)}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
