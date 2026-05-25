import type { RecommendationRationale as Rationale } from '../../data/recommendationRationale'
import ui from './ui.module.css'

type Props = {
  rationale: Rationale
}

export function RecommendationRationaleBlock({ rationale }: Props) {
  return (
    <div className={ui.tileRationale}>
      <div className={ui.tileRationaleRow}>
        <span className={ui.tileRationaleLabel}>Проанализировали</span>
        <span className={ui.tileRationaleText}>{rationale.analyzed}</span>
      </div>
      <div className={ui.tileRationaleRow}>
        <span className={ui.tileRationaleLabel}>Сигналы</span>
        <span className={ui.tileRationaleText}>{rationale.signals}</span>
      </div>
      <div className={ui.tileRationaleRow}>
        <span className={ui.tileRationaleLabel}>Вывод</span>
        <span className={ui.tileRationaleText}>{rationale.conclusion}</span>
      </div>
    </div>
  )
}
