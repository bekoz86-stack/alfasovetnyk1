import { formatRub } from '../lib/formatRub'
import type { GroupCompany } from '../data/rosagroholding'
import styles from './FinancialTables.module.css'

const YEARS = ['2023', '2024', '2025', '2026'] as const

type Props = {
  companies: GroupCompany[]
}

export function RevenueMatrixTable({ companies }: Props) {
  return (
    <section className={styles.wrap}>
      <h3 className={styles.title}>Выручка по компаниям группы, млн ₽</h3>
      <p className={styles.sub}>
        Доля 2025 — от внешней выручки суммарно по юрлицам до консолидационных eliminations (в
        сводной таблице учтены внутригрупповые обороты).
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.sticky}>Организация</th>
              {YEARS.map((y) => (
                <th key={y}>{y}</th>
              ))}
              <th>Доля 2025, %</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((c) => (
              <tr key={c.id}>
                <td className={styles.sticky}>
                  <div className={styles.cname}>{c.name}</div>
                  <div className={styles.crole}>{c.role}</div>
                </td>
                {YEARS.map((y) => (
                  <td key={y} className={styles.num}>
                    {formatRub(c.fs[y].revenue, 0)}
                  </td>
                ))}
                <td className={styles.num}>{c.share2025Pct.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
