import { CashGapRecommendation } from '../features/cash-gap/CashGapRecommendation'
import { IconTile } from '../components/ui/IconTile'
import { IconTileGrid } from '../components/ui/IconTileGrid'
import { NewsMarquee } from '../components/NewsMarquee'
import {
  BIZ_WEATHER_REGION,
  QUARTER_LEADER,
  REGIONAL_BENEFITS,
  WEATHER_NOW,
} from '../data/homeDashboard'
import { riskLabel, TOP_BUYERS, TURNOVER_DAYS_LABEL } from '../data/counterpartiesPane'
import { CONSOLIDATED, HOLDING } from '../data/rosagroholding'
import { formatMlnRub, formatRub } from '../lib/formatRub'
import styles from './Page.module.css'
import hm from './HomePage.module.css'

export function HomePage() {
  const c25 = CONSOLIDATED['2025']
  const ebitdaMargin = (c25.ebitda / c25.revenue) * 100
  const netMargin = (c25.netProfit / c25.revenue) * 100
  const netDebtEbitda = c25.interestBearingDebt / c25.ebitda

  const topCp = TOP_BUYERS.slice(0, 2)
  const gaugeW = `${BIZ_WEATHER_REGION.index}%`

  return (
    <div className={hm.dash}>
      <NewsMarquee />

      <header className={hm.dashHead}>
        <h1 className={`${styles.pageTitle} ${hm.dashTitle}`}>Главная</h1>
      </header>

      <div className={hm.weatherStrip} aria-label="Погода и бизнес-погода">
        <div className={hm.weatherWidget}>
          <button type="button" className={hm.weatherWidgetMini}>
            <span className={hm.weatherWidgetTitle}>Погода</span>
            <span className={hm.weatherWidgetVal}>
              {WEATHER_NOW.tempC}° {WEATHER_NOW.city}
            </span>
          </button>
          <div className={hm.weatherWidgetPopover} role="region" aria-label="Подробности о погоде">
            <p className={hm.weatherPopoverLine}>{WEATHER_NOW.condition}</p>
            <p className={hm.weatherPopoverMeta}>
              Влажность {WEATHER_NOW.humidity}% · ветер {WEATHER_NOW.windMs} м/с · обновлено{' '}
              {WEATHER_NOW.updated}
            </p>
          </div>
        </div>

        <div className={hm.weatherWidget}>
          <button type="button" className={hm.weatherWidgetMini}>
            <span className={hm.weatherWidgetTitle}>Бизнес-погода</span>
            <span className={hm.weatherWidgetVal}>
              {BIZ_WEATHER_REGION.index}/100
            </span>
          </button>
          <div className={hm.weatherWidgetPopover} role="region" aria-label="Подробности бизнес-погоды">
            <p className={hm.weatherPopoverMood}>{BIZ_WEATHER_REGION.mood}</p>
            <div className={hm.weatherPopoverGauge} aria-hidden>
              <div className={hm.weatherPopoverGaugeFill} style={{ width: gaugeW }} />
            </div>
            <ul className={hm.weatherPopoverList}>
              {BIZ_WEATHER_REGION.drivers.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className={hm.weatherPopoverCaption}>{BIZ_WEATHER_REGION.vizCaption}</p>
          </div>
        </div>
      </div>

      <section className={`${hm.benefits} ${hm.benefitsDense}`}>
        <h3 className={hm.h3t}>{REGIONAL_BENEFITS.title}</h3>
        <ul className={hm.benList}>
          {REGIONAL_BENEFITS.items.map((b) => (
            <li key={b.name}>
              <strong>{b.name}</strong>
              <span className={hm.benMeta}>
                {b.term} · {b.ref}
              </span>
            </li>
          ))}
        </ul>
        <p className={hm.benFoot}>{REGIONAL_BENEFITS.note}</p>
      </section>

      <section className={`${hm.hero} ${hm.heroCompact}`}>
        <h2>{QUARTER_LEADER.headline}</h2>
        <p className={hm.heroLead}>{QUARTER_LEADER.blurb}</p>
        <div className={hm.heroMetric}>
          <div>
            <div className={hm.big}>топ-{QUARTER_LEADER.percentile}%</div>
            <div className={hm.bigLabel}>
              {QUARTER_LEADER.metric} · {QUARTER_LEADER.quarter}
            </div>
          </div>
          <div>
            <div className={hm.big}>{ebitdaMargin.toFixed(1)}%</div>
            <div className={hm.bigLabel}>EBITDA margin</div>
          </div>
        </div>
        <p className={hm.heroSources}>{QUARTER_LEADER.sources}</p>
      </section>

      <div className={`${styles.kpiRow} ${styles.kpiRowHome}`}>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>Выручка 2025</div>
          <div className={styles.kpiValue}>{formatMlnRub(c25.revenue)}</div>
          <div className={styles.kpiHint}>После eliminations</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>EBITDA margin</div>
          <div className={styles.kpiValue}>{ebitdaMargin.toFixed(1)}%</div>
          <div className={styles.kpiHint}>к бенчм. 11,4%</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>Чистая маржа</div>
          <div className={styles.kpiValue}>{netMargin.toFixed(1)}%</div>
          <div className={styles.kpiHint}>синтетика</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>Net debt / EBITDA</div>
          <div className={styles.kpiValue}>{netDebtEbitda.toFixed(2)}×</div>
          <div className={styles.kpiHint}>ков. 2026</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>OCF 2025</div>
          <div className={styles.kpiValue}>{formatRub(c25.operatingCashFlow, 0)}</div>
          <div className={styles.kpiHint}>млн ₽</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>Земля</div>
          <div className={styles.kpiValue}>{formatRub(HOLDING.landBankHa, 0)}</div>
          <div className={styles.kpiHint}>га · {HOLDING.employeesGroup} чел.</div>
        </div>
      </div>

      <CashGapRecommendation />

      <IconTileGrid>
        <IconTile
          icon="wallet"
          title="Центр управления финансами"
          body="Потоки 51, советы и продукты банка, анализ 51 и риски контрагентов."
          pill="Открыть"
          href="/finance"
          variant="primary"
        />
        <IconTile
          icon="users"
          title="Контрагенты"
          body={
            topCp
              .map((x) => `${x.name} — ${riskLabel(x.risk).toLowerCase()} (${TURNOVER_DAYS_LABEL} ${x.dso})`)
              .join(' · ') || 'Топ покупателей'
          }
          pill="Списки"
          href="/counterparties"
        />
        <IconTile
          icon="bulb"
          title="Идея"
          body="5 инноваций для агробизнеса с эффектом в млн ₽."
          pill="Смотреть"
          href="/ideas"
        />
      </IconTileGrid>
    </div>
  )
}
