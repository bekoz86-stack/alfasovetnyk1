import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TOP_BUYERS, TOP_SUPPLIERS, type CounterpartyPaneRow } from '../data/counterpartiesPane'
import { PageHeader } from '../components/ui/PageHeader'
import { CounterpartyRowCard } from '../features/counterparties/CounterpartyRowCard'
import { RiskModal } from '../features/counterparties/RiskModal'
import cp from './CounterpartiesPage.module.css'

export function CounterpartiesPage() {
  const [searchParams] = useSearchParams()
  const focusInn = searchParams.get('focus')
  const [detail, setDetail] = useState<CounterpartyPaneRow | null>(null)
  const closeModal = useCallback(() => setDetail(null), [])

  useEffect(() => {
    if (!focusInn) return
    const row =
      TOP_BUYERS.find((x) => x.inn === focusInn) ??
      TOP_SUPPLIERS.find((x) => x.inn === focusInn)
    if (row) {
      setDetail(row)
      const el = document.querySelector(`[data-inn="${focusInn}"]`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [focusInn])

  return (
    <div className={cp.layout}>
      <PageHeader
        title="Контрагенты"
        lead="Топ поставщиков и покупателей. Наведите на иконку контрагента — появится сводка; меры снижения риска — по кнопке во всплывающем окне."
      />

      <div className={cp.cols}>
        <div className={cp.panel}>
          <div className={cp.panelHead}>Топ поставщиков</div>
          <div className={cp.list}>
            {TOP_SUPPLIERS.map((r) => (
              <CounterpartyRowCard
                key={r.inn}
                row={r}
                onOpen={setDetail}
                focused={focusInn === r.inn}
              />
            ))}
          </div>
        </div>
        <div className={cp.panel}>
          <div className={cp.panelHead}>Топ покупателей</div>
          <div className={cp.list}>
            {TOP_BUYERS.map((r) => (
              <CounterpartyRowCard
                key={r.inn}
                row={r}
                onOpen={setDetail}
                focused={focusInn === r.inn}
              />
            ))}
          </div>
        </div>
      </div>

      {detail && (
        <RiskModal row={detail} onClose={closeModal} titleId={`cp-risk-${detail.inn}`} />
      )}
    </div>
  )
}
