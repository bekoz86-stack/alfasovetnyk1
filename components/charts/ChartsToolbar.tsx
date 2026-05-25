import { GROUP_COMPANIES } from '../../data/rosagroholding'
import type { ChartsPreferences, Granularity51 } from '../../features/charts/useChartsPreferences'
import styles from './ChartsToolbar.module.css'

type Props = {
  entityId: ChartsPreferences['entityId']
  onEntityChange: (id: ChartsPreferences['entityId']) => void
  onReset: () => void
  /** Только выбор юрлица для графика ликвидности */
  liquidityOnly?: boolean
  granularity51?: Granularity51
  onGranularityChange?: (g: Granularity51) => void
}

export function ChartsToolbar({
  entityId,
  granularity51 = 'month',
  onEntityChange,
  onGranularityChange,
  onReset,
  liquidityOnly = false,
}: Props) {
  return (
    <section className={styles.wrap} aria-label="Настройки графиков">
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="chart-entity">
            {liquidityOnly ? 'Разрез для ликвидности' : 'РСБУ: разрез отчётности'}
          </label>
          <select
            id="chart-entity"
            className={styles.select}
            value={entityId}
            onChange={(e) =>
              onEntityChange(
                e.target.value === 'consolidated' ? 'consolidated' : e.target.value,
              )
            }
          >
            <option value="consolidated">Консолидация группы (РСБУ)</option>
            {GROUP_COMPANIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        {!liquidityOnly && onGranularityChange && (
          <>
            <div className={styles.field}>
              <label htmlFor="chart-gran">Счёт 51: детализация времени</label>
              <select
                id="chart-gran"
                className={styles.select}
                value={granularity51}
                onChange={(e) => onGranularityChange(e.target.value as Granularity51)}
              >
                <option value="month">По месяцам</option>
                <option value="week">По неделям</option>
                <option value="day">По дням</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="chart-horizon">Горизонт кэша</label>
              <div id="chart-horizon" className={styles.badge}>
                Комбо: 13 недель + 12 месяцев
              </div>
            </div>
          </>
        )}
        <button type="button" className={styles.reset} onClick={onReset}>
          Сбросить настройки графиков
        </button>
      </div>
      <p className={styles.hint}>
        {liquidityOnly ? (
          <>
            Настройки сохраняются в этом браузере. График чистой ликвидности пересчитывается по доле
            выручки выбранного юрлица (демо).
          </>
        ) : (
          <>
            Настройки сохраняются в этом браузере. Отчётность в разделе — <strong>только РСБУ</strong>{' '}
            (демо). Детализация 51 влияет на нижний график; комбо-горизонт всегда показывает 13 недель и
            12 месяцев параллельно.
          </>
        )}
      </p>
    </section>
  )
}
