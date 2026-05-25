import {
  getCounterpartyRiskExplain,
  riskLabel,
  TURNOVER_DAYS_LABEL,
  type CounterpartyPaneRow,
  type CpRiskLevel,
} from '../../data/counterpartiesPane'
import { formatRub } from '../../lib/formatRub'
import { IconUsers } from '../../components/ui/icons'
import cp from '../../pages/CounterpartiesPage.module.css'

function badgeClass(r: CpRiskLevel): string {
  if (r === 'high') return cp.badgeHigh
  if (r === 'medium') return cp.badgeMedium
  return cp.badgeLow
}

function iconRiskClass(r: CpRiskLevel): string {
  if (r === 'high') return cp.iconRisk_high
  if (r === 'medium') return cp.iconRisk_medium
  return cp.iconRisk_low
}

type Props = {
  row: CounterpartyPaneRow
  onOpenDetails?: (row: CounterpartyPaneRow) => void
}

export function CounterpartyIconPopover({ row, onOpenDetails }: Props) {
  const explain = getCounterpartyRiskExplain(row.inn)

  return (
    <div className={cp.iconWrap}>
      <span
        className={`${cp.iconTrigger} ${iconRiskClass(row.risk)}`}
        tabIndex={0}
        aria-label={`Сводка по контрагенту ${row.name}`}
      >
        <IconUsers className={cp.iconSvg} />
      </span>
      <div className={cp.iconPopover} role="tooltip" id={`cp-tip-${row.inn}`}>
        <p className={cp.popoverTitle}>{row.name}</p>
        <p className={cp.popoverMeta}>
          ИНН {row.inn} · {row.segment}
        </p>
        <span className={badgeClass(row.risk)}>{riskLabel(row.risk)} риск</span>
        <p className={cp.popoverStatus}>{row.status}</p>
        <div className={cp.popoverMetrics}>
          <span>
            {TURNOVER_DAYS_LABEL} {row.dso}
          </span>
          <span>Проср. {row.overduePct}%</span>
          <span>~{formatRub(row.turnoverMln, 0)} млн ₽</span>
          {row.concentrationPct != null && <span>доля {row.concentrationPct}%</span>}
        </div>
        <p className={cp.popoverRisk}>{explain.riskReason}</p>
        {onOpenDetails && (
          <button
            type="button"
            className={cp.popoverAction}
            onClick={() => onOpenDetails(row)}
          >
            Меры снижения риска
          </button>
        )}
      </div>
    </div>
  )
}
