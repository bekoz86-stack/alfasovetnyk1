import {
  riskLabel,
  TURNOVER_DAYS_LABEL,
  type CounterpartyPaneRow,
  type CpRiskLevel,
} from '../../data/counterpartiesPane'
import { formatRub } from '../../lib/formatRub'
import { CounterpartyIconPopover } from './CounterpartyIconPopover'
import cp from '../../pages/CounterpartiesPage.module.css'

function stripClass(r: CpRiskLevel): string {
  if (r === 'high') return `${cp.strip} ${cp.stripHigh}`
  if (r === 'medium') return `${cp.strip} ${cp.stripMedium}`
  return `${cp.strip} ${cp.stripLow}`
}

function badgeClass(r: CpRiskLevel): string {
  if (r === 'high') return cp.badgeHigh
  if (r === 'medium') return cp.badgeMedium
  return cp.badgeLow
}

export function CounterpartyRowCard({
  row,
  onOpen,
  focused,
}: {
  row: CounterpartyPaneRow
  onOpen?: (r: CounterpartyPaneRow) => void
  focused?: boolean
}) {
  return (
    <article
      className={`${cp.row} ${focused ? cp.rowFocused : ''}`}
      data-inn={row.inn}
    >
      <div className={stripClass(row.risk)} aria-hidden />
      <CounterpartyIconPopover row={row} onOpenDetails={onOpen} />
      <div className={cp.main}>
        <p className={cp.name}>{row.name}</p>
        <p className={cp.meta}>
          ИНН {row.inn} · {row.segment}
        </p>
        <p className={cp.status}>{row.status}</p>
        <span className={badgeClass(row.risk)}>{riskLabel(row.risk)} риск</span>
      </div>
      <div className={cp.side}>
        <div>
          {TURNOVER_DAYS_LABEL} {row.dso}
        </div>
        <div>Проср. {row.overduePct}%</div>
        <div>~{formatRub(row.turnoverMln, 0)} млн ₽</div>
        {row.concentrationPct != null && <div>доля {row.concentrationPct}%</div>}
      </div>
    </article>
  )
}
