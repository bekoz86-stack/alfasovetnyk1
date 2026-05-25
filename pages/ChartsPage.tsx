import { RevenueEbitdaYearsChart } from '../components/charts/RevenueEbitdaYearsChart'
import { RevenueByCompanyBarChart } from '../components/charts/RevenueByCompanyBarChart'
import { Card51FlowsChart } from '../components/charts/Card51FlowsChart'
import { EbitdaMarginTrendChart } from '../components/charts/EbitdaMarginTrendChart'
import { ChartsToolbar } from '../components/charts/ChartsToolbar'
import { getCard51Series, GROUP_COMPANIES, HOLDING } from '../data/rosagroholding'
import { useChartsPreferences } from '../features/charts/useChartsPreferences'
import styles from './Page.module.css'
import ch from './ChartsPage.module.css'

function entityShortLabel(entityId: 'consolidated' | string): string {
  if (entityId === 'consolidated') return 'группа (консолидация РСБУ)'
  return GROUP_COMPANIES.find((c) => c.id === entityId)?.name ?? entityId
}

function granularityLabel(g: 'month' | 'week' | 'day'): string {
  if (g === 'month') return 'месяцам'
  if (g === 'week') return 'неделям'
  return 'дням'
}

export function ChartsPage() {
  const { prefs, setEntityId, setGranularity51, resetPrefs } = useChartsPreferences()

  const weeksPoints = getCard51Series(prefs.entityId, 'week')
  const monthsPoints = getCard51Series(prefs.entityId, 'month')
  const detailPoints = getCard51Series(prefs.entityId, prefs.granularity51)
  const denseDetail = prefs.granularity51 === 'day'

  return (
    <div>
      <h1 className={styles.pageTitle}>Графики финансовых данных</h1>
      <p className={styles.lead}>
        Визуализации для {HOLDING.brand}: <strong>только РСБУ</strong> в блоке отчётности; по счёту{' '}
        <strong>51</strong> — агрегаты выписок (демо). Горизонт кэша: <strong>комбо 13 недель + 12
        месяцев</strong>; детализацию 51 можно менять от месяца до дня.
      </p>

      <ChartsToolbar
        entityId={prefs.entityId}
        granularity51={prefs.granularity51}
        onEntityChange={setEntityId}
        onGranularityChange={setGranularity51}
        onReset={resetPrefs}
      />

      <h2 className={ch.sectionTitle}>Комбо-горизонт ликвидности (счёт 51)</h2>
      <p className={ch.sectionLead}>
        Два графика всегда рядом: последние <strong>13 недель</strong> и обзор <strong>12
        месяцев</strong> 2025 для «{entityShortLabel(prefs.entityId)}». Масштаб по юрлицу —
        демо-аппроксимация доли в групповом контуре.
      </p>
      <div className={ch.comboRow}>
        <Card51FlowsChart
          title="13 недель · поступления и списания"
          subtitle="Недельные обороты по дебету/кредиту 51 и средний EOD-остаток (млн ₽)."
          points={weeksPoints}
        />
        <Card51FlowsChart
          title="12 месяцев 2025 · обзор"
          subtitle="Месячные обороты и средний остаток для сопоставления с ОФР/ОДДС (РСБУ)."
          points={monthsPoints}
        />
      </div>

      <h2 className={ch.sectionTitle}>Отчётность РСБУ (дрилл-даун)</h2>
      <p className={ch.sectionLead}>
        Выбор юрлица в панели выше перестраивает ряды выручки и EBITDA margin по формам РСБУ (демо).
      </p>
      <div className={ch.chartsGrid}>
        <RevenueEbitdaYearsChart entityId={prefs.entityId} />
        <EbitdaMarginTrendChart entityId={prefs.entityId} />
      </div>

      <h2 className={ch.sectionTitle}>
        Счёт 51: детализация по {granularityLabel(prefs.granularity51)}
      </h2>
      <p className={ch.sectionLead}>
        Настраиваемая шкала времени — от месяца до дня. Для дня показан фрагмент июня 2025 (30
        наблюдений); в продукте диапазон задаёт пользователь.
      </p>
      <div className={ch.chartsGrid}>
        <Card51FlowsChart
          title={`Поступления и списания · ${entityShortLabel(prefs.entityId)}`}
          subtitle={`Обороты 51, шаг: ${granularityLabel(prefs.granularity51)}; ср. остаток под подписью.`}
          points={detailPoints}
          dense={denseDetail}
        />
        <RevenueByCompanyBarChart selectedEntityId={prefs.entityId} />
      </div>

      <div className={ch.twoCol}>
        <div className={ch.col}>
          <h2 className={ch.h2}>Ретроспектива (факт РСБУ + факт 51)</h2>
          <ul className={ch.list}>
            <li>
              <strong>ОФР (РСБУ):</strong> выручка, валовая прибыль, EBITDA, чистая прибыль по
              годам и кварталам; структура себестоимости и операционных расходов.
            </li>
            <li>
              <strong>Баланс (РСБУ):</strong> активы, капитал, процентный долг; ДЗ, КЗ, запасы и
              сезон уборки.
            </li>
            <li>
              <strong>ОДДС (РСБУ):</strong> операционный, инвестиционный, финансовый потоки; сверка
              с движением по 51.
            </li>
            <li>
              <strong>Счёт 51:</strong> сальдо EOD, обороты Дт/Кт, топ контрагентов; внутригруппа
              после подтверждения состава в СПАРК.
            </li>
            <li>
              <strong>Дрилл-даун:</strong> те же показатели по каждому юрлицу группы (как в
              селекторе).
            </li>
          </ul>
        </div>
        <div className={ch.col}>
          <h2 className={ch.h2}>Прогноз (комбо + сценарии)</h2>
          <ul className={ch.list}>
            <li>
              <strong>13 недель + 12 месяцев:</strong> одновременно тактика и сезонность; база для
              советника по овердрафту и ВКЛ.
            </li>
            <li>
              <strong>Кэш по дням:</strong> детекция «красных» дней и сценариев задержки входящих.
            </li>
            <li>
              <strong>Ковенанты:</strong> Net debt / EBITDA, Interest cover — факт vs прогноз.
            </li>
            <li>
              <strong>Связка 51 ↔ РСБУ:</strong> водопад остатка и объяснимость отклонений OCF.
            </li>
            <li>
              <strong>Отрасль:</strong> наложение цен на выручку и на денежный контур.
            </li>
          </ul>
        </div>
      </div>

      <p className={ch.note}>
        * 2026 на графиках отчётности — прогноз сервиса, не аудированные формы РСБУ.
      </p>

      <section className={`${styles.card} ${ch.more}`}>
        <h3>Расширение при интеграции реальных выписок и бухгалтерии</h3>
        <p className={styles.lead} style={{ fontSize: 14, marginBottom: 12 }}>
          По <strong>51</strong>: heatmap дней с отрицательным сальдо, Sankey «источник → назначение»,
          фильтр по контрагенту и произвольный календарный диапазон (день–месяц).
        </p>
        <p className={styles.lead} style={{ fontSize: 14, marginBottom: 0 }}>
          По <strong>РСБУ</strong>: тепловая карта коэффициентов по юрлицам, bridge EBITDA, формы
          баланса и ОДДС с drill-down в первичку.
        </p>
        <span className={styles.pill}>МСФО в этом разделе не показываем — по вашему требованию</span>
      </section>
    </div>
  )
}
