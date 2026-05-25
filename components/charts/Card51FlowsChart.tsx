import type { Card51Point } from '../../data/rosagroholding'
import { linearScale, niceAxisMax } from '../../lib/chartScale'
import { ChartYAxis } from './ChartYAxis'
import c from './ChartsCommon.module.css'
import s from './Card51FlowsChart.module.css'

type Props = {
  title: string
  subtitle: string
  points: Card51Point[]
  dense?: boolean
}

const CHART_H = 200
const ZERO_LINE = 110

export function Card51FlowsChart({ title, subtitle, points, dense }: Props) {
  const posMax = Math.max(...points.map((m) => Math.max(0, m.net)), 1)
  const negMax = Math.max(...points.map((m) => Math.max(0, -m.net)), 1)
  const axisMax = niceAxisMax(Math.max(posMax, negMax, ...points.map((m) => m.inflow)))

  const posRange = CHART_H - ZERO_LINE - 8
  const negRange = ZERO_LINE - 16

  return (
    <div className={c.chartCard}>
      <h3 className={c.chartTitle}>{title}</h3>
      <p className={c.chartSub}>{subtitle}</p>
      <div className={s.plotRow}>
        <ChartYAxis max={axisMax} heightPx={CHART_H} />
        <div className={`${s.chart} ${dense ? s.scrollX : ''}`}>
          <div
            className={s.inner}
            style={{
              minWidth: dense ? `${Math.max(points.length * 14, 400)}px` : undefined,
              height: CHART_H,
            }}
          >
            <div className={s.zeroLine} style={{ bottom: `${CHART_H - ZERO_LINE}px` }} />
            {points.map((m) => {
              const neg = m.net < 0
              const h = neg
                ? linearScale(-m.net, 0, negMax, negRange)
                : linearScale(m.net, 0, posMax, posRange)
              const inH = linearScale(m.inflow, 0, axisMax, 20)
              const outH = linearScale(m.outflow, 0, axisMax, 20)
              const tip = `${m.label}: поступления ${m.inflow}, списания ${m.outflow}, net ${m.net} млн ₽ · ср. остаток ${m.avgEndOfDayBalance} млн ₽`

              return (
                <div
                  key={m.label}
                  className={`${s.col} ${neg ? s.colNeg : ''}`}
                  title={tip}
                >
                  <div className={s.colInner} style={{ height: CHART_H }}>
                    {!neg && (
                      <span className={s.netVal} style={{ bottom: `${ZERO_LINE + h + 2}px` }}>
                        +{m.net}
                      </span>
                    )}
                    <div
                      className={`${s.netBar} ${neg ? s.netNeg : s.netPos}`}
                      style={
                        neg
                          ? {
                              height: `${Math.max(h, 4)}px`,
                              bottom: `${CHART_H - ZERO_LINE - h}px`,
                            }
                          : {
                              height: `${Math.max(h, 4)}px`,
                              bottom: `${CHART_H - ZERO_LINE}px`,
                            }
                      }
                    />
                    {neg && (
                      <span className={`${s.netVal} ${s.netValNeg}`} style={{ bottom: `${CHART_H - ZERO_LINE - h - 14}px` }}>
                        {m.net}
                      </span>
                    )}
                    <div className={s.flowMarks} style={{ bottom: `${CHART_H - ZERO_LINE}px` }}>
                      <span className={s.markIn} style={{ height: `${Math.max(inH, 2)}px` }} />
                      <span className={s.markOut} style={{ height: `${Math.max(outH, 2)}px` }} />
                    </div>
                  </div>
                  <div className={dense ? s.labDense : s.lab}>{m.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <div className={c.legend}>
        <span>
          <i className={s.legPos} />
          Чистый поток (net), млн ₽
        </span>
        <span>
          <i className={s.legIn} />
          Поступления
        </span>
        <span>
          <i className={s.legOut} />
          Списания
        </span>
        <span className={c.mono}>наведите — остаток 51</span>
      </div>
    </div>
  )
}
