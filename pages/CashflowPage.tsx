import { CashGapRecommendation } from '../features/cash-gap/CashGapRecommendation'
import { LiquidityChart } from '../components/LiquidityChart'
import { FinancialsByYearTable } from '../components/FinancialsByYearTable'
import { RevenueMatrixTable } from '../components/RevenueMatrixTable'
import { CONSOLIDATED, GROUP_COMPANIES, HOLDING } from '../data/rosagroholding'
import { formatRub } from '../lib/formatRub'
import styles from './Page.module.css'

export function CashflowPage() {
  const elimRow = {
    label: 'Внутригрупповые eliminations (выручка), млн ₽',
    values: {
      '2023': formatRub(CONSOLIDATED['2023'].eliminations, 0),
      '2024': formatRub(CONSOLIDATED['2024'].eliminations, 0),
      '2025': formatRub(CONSOLIDATED['2025'].eliminations, 0),
      '2026': formatRub(CONSOLIDATED['2026'].eliminations, 0),
    },
  }

  return (
    <div>
      <h1 className={styles.pageTitle}>Денежные потоки</h1>
      <p className={styles.lead}>
        Прогноз поступлений и списаний по 15 расчётным счетам группы {HOLDING.brand}. Внутригрупповые
        переводы исключены после подтверждения состава в СПАРК (в таблице — строка eliminations).
      </p>

      <div className={styles.grid}>
        <CashGapRecommendation heading="Алерт: кассовый разрыв (прогноз)" />
        <LiquidityChart />
        <FinancialsByYearTable
          title="Ключевые строки ОФР и денежный поток (консолидировано)"
          subtitle="Показатели в млн ₽, после устранения внутригрупповой выручки."
          data={CONSOLIDATED}
          extraRow={elimRow}
          footnote="2026 — прогноз сервиса с учётом базового сценария цен и уборки. Источник: синтетическая отчётность демо-группы."
        />
        <RevenueMatrixTable companies={GROUP_COMPANIES} />
      </div>
    </div>
  )
}
