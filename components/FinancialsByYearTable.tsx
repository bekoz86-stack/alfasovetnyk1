import type { CompanyFs, FsYear } from '../data/rosagroholding'
import { formatRub } from '../lib/formatRub'
import styles from './FinancialTables.module.css'

const YEARS: FsYear[] = ['2023', '2024', '2025', '2026']

const rows: { key: keyof CompanyFs; label: string }[] = [
  { key: 'revenue', label: 'Выручка' },
  { key: 'costOfSales', label: 'Себестоимость продаж' },
  { key: 'grossProfit', label: 'Валовая прибыль' },
  { key: 'ebitda', label: 'EBITDA' },
  { key: 'ebit', label: 'EBIT' },
  { key: 'netProfit', label: 'Чистая прибыль' },
  { key: 'operatingCashFlow', label: 'Денежный поток от операций' },
  { key: 'totalAssets', label: 'Активы' },
  { key: 'equity', label: 'Капитал' },
  { key: 'interestBearingDebt', label: 'Процентный долг' },
  { key: 'receivables', label: 'Дебиторская задолженность' },
  { key: 'payables', label: 'Кредиторская задолженность' },
  { key: 'inventory', label: 'Запасы' },
]

type Props = {
  title: string
  subtitle?: string
  data: Record<FsYear, CompanyFs>
  /** Доп. строка для консолидации */
  extraRow?: { label: string; values: Record<FsYear, string> }
  footnote?: string
}

export function FinancialsByYearTable({ title, subtitle, data, extraRow, footnote }: Props) {
  return (
    <section className={styles.wrap}>
      <h3 className={styles.title}>{title}</h3>
      {subtitle && <p className={styles.sub}>{subtitle}</p>}
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.sticky}>Показатель, млн ₽</th>
              {YEARS.map((y) => (
                <th key={y}>
                  {y}
                  {y === '2026' ? ' (прогноз)' : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <td className={styles.sticky}>{r.label}</td>
                {YEARS.map((y) => (
                  <td key={y} className={styles.num}>
                    {formatRub(data[y][r.key], 0)}
                  </td>
                ))}
              </tr>
            ))}
            {extraRow && (
              <tr className={styles.metaRow}>
                <td className={styles.sticky}>{extraRow.label}</td>
                {YEARS.map((y) => (
                  <td key={y}>
                    {extraRow.values[y]}
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {footnote && <p className={styles.note}>{footnote}</p>}
    </section>
  )
}
