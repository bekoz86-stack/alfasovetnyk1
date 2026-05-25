import { useEffect } from 'react'
import {
  getCounterpartyRiskExplain,
  riskLabel,
  TURNOVER_DAYS_LABEL,
  type CounterpartyPaneRow,
  type CpRiskLevel,
} from '../../data/counterpartiesPane'
import { formatRub } from '../../lib/formatRub'
import m from './RiskModal.module.css'

function badgeClass(r: CpRiskLevel): string {
  if (r === 'high') return m.badgeHigh
  if (r === 'medium') return m.badgeMedium
  return m.badgeLow
}

export function RiskModal({
  row,
  onClose,
  titleId,
}: {
  row: CounterpartyPaneRow
  onClose: () => void
  titleId: string
}) {
  const explain = getCounterpartyRiskExplain(row.inn)
  const mitigations = explain.mitigations.slice(0, 4)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className={m.modalBackdrop} role="presentation" onClick={onClose}>
      <div
        className={m.modalDialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={m.modalHeader}>
          <div className={m.modalTitleBlock}>
            <h2 id={titleId} className={m.modalTitle}>
              {row.name}
            </h2>
            <p className={m.modalMeta}>
              ИНН {row.inn} · {row.segment}
            </p>
            <span className={badgeClass(row.risk)}>{riskLabel(row.risk)} риск</span>
          </div>
          <button type="button" className={m.modalClose} onClick={onClose}>
            Закрыть
          </button>
        </div>

        <div className={m.modalMetrics}>
          <span>
            {TURNOVER_DAYS_LABEL} {row.dso}
          </span>
          <span>Просрочка {row.overduePct}%</span>
          <span>Оборот ~{formatRub(row.turnoverMln, 0)} млн ₽</span>
          {row.concentrationPct != null && <span>Доля {row.concentrationPct}%</span>}
        </div>

        <section className={m.modalSection}>
          <h3 className={m.modalH3}>Риск</h3>
          <p className={m.modalP}>{explain.riskReason}</p>
          <p className={m.modalMuted}>{explain.plainBackground}</p>
        </section>

        <section className={m.modalSection}>
          <h3 className={m.modalH3}>Как снизить риск</h3>
          <ul className={m.mitigationList}>
            {mitigations.map((mit) => (
              <li key={mit.product} className={m.mitigationItem}>
                <strong className={m.mitigationProduct}>{mit.product}</strong>
                <span className={m.mitigationText}>{mit.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
