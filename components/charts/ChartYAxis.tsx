import { axisTicks } from '../../lib/chartScale'
import s from './ChartYAxis.module.css'

type Props = {
  max: number
  unit?: string
  heightPx?: number
}

export function ChartYAxis({ max, unit = 'млн ₽', heightPx = 200 }: Props) {
  const ticks = axisTicks(max, 4).reverse()

  return (
    <div className={s.wrap} style={{ height: heightPx }} aria-hidden>
      {ticks.map((t) => (
        <span key={t} className={s.tick}>
          {t}
        </span>
      ))}
      <span className={s.unit}>{unit}</span>
    </div>
  )
}
