import { useMemo } from 'react'
import { MONTHLY_NET_LIQUIDITY_MLN, GROUP_COMPANIES } from '../data/rosagroholding'
import { entityScaleFactor, linearScale, niceAxisMax } from '../lib/chartScale'
import { ChartYAxis } from './charts/ChartYAxis'
import styles from './LiquidityChart.module.css'

const CHART_H = 200
const ZERO_Y = 100

type Props = {
  entityId?: 'consolidated' | string
}

function entityLabel(entityId: 'consolidated' | string): string {
  if (entityId === 'consolidated') return 'консолидация группы'
  return GROUP_COMPANIES.find((c) => c.id === entityId)?.name ?? entityId
}

export function LiquidityChart({ entityId = 'consolidated' }: Props) {
  const factor = entityScaleFactor(entityId)
  const rows = useMemo(
    () =>
      MONTHLY_NET_LIQUIDITY_MLN.map((m) => ({
        ...m,
        value: Math.round((m.fact ?? m.forecast ?? 0) * factor),
        isForecast: m.fact == null,
      })),
    [factor],
  )

  const maxAbs = niceAxisMax(Math.max(...rows.map((r) => Math.abs(r.value)), 1))
  const half = CHART_H / 2 - 12

  return (
    <section className={styles.wrap} aria-label="График чистой ликвидности">
      <h3 className={styles.title}>Чистая ликвидность, млн ₽</h3>
      <p className={styles.sub}>
        Факт янв.–июнь 2026 и прогноз июль–дек. · {entityLabel(entityId)}. Нулевая линия — безубыточный
        денежный поток; ниже — кассовый разрыв.
      </p>
      <div className={styles.plotRow}>
        <ChartYAxis max={maxAbs} heightPx={CHART_H} />
        <div className={styles.chart}>
          <div className={styles.zeroLine} />
          {rows.map((m) => {
            const v = m.value
            const neg = v < 0
            const h = linearScale(Math.abs(v), 0, maxAbs, half)
            const barH = Math.max(h, v !== 0 ? 3 : 0)
            return (
              <div key={m.month} className={styles.col} title={`${m.month}: ${v} млн ₽`}>
                <div className={styles.colPlot} style={{ height: CHART_H }}>
                  <span
                    className={`${styles.val} ${neg ? styles.valNeg : ''}`}
                    style={
                      neg
                        ? { top: `${ZERO_Y + barH + 2}px` }
                        : { bottom: `${CHART_H - ZERO_Y + barH + 2}px` }
                    }
                  >
                    {v}
                  </span>
                  <div
                    className={`${styles.bar} ${m.isForecast ? styles.forecast : ''} ${neg ? styles.neg : ''}`}
                    style={
                      neg
                        ? {
                            height: `${barH}px`,
                            top: `${ZERO_Y}px`,
                          }
                        : {
                            height: `${barH}px`,
                            bottom: `${CHART_H - ZERO_Y}px`,
                          }
                    }
                  />
                </div>
                <div className={styles.lab}>{m.month}</div>
              </div>
            )
          })}
        </div>
      </div>
      <div className={styles.legend}>
        <span>
          <i className={styles.iFact} /> факт
        </span>
        <span>
          <i className={styles.iFc} /> прогноз
        </span>
      </div>
    </section>
  )
}
