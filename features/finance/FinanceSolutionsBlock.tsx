import { ADVICE_TILES } from '../../data/adviceContent'
import { SECONDARY_SOLUTIONS } from '../../data/solutionsCatalog'
import { FINANCE_OPERATIONAL_RECS } from '../../data/financeRecommendations'
import type { CreditApplyConfig } from '../../data/creditApply'
import { formatRub } from '../../lib/formatRub'
import { PageHeader } from '../../components/ui/PageHeader'
import { IconTile } from '../../components/ui/IconTile'
import { IconTileGrid } from '../../components/ui/IconTileGrid'
import fh from '../../pages/FinanceHubPage.module.css'
import styles from '../../pages/Page.module.css'

type Props = {
  onApply: (config: CreditApplyConfig) => void
}

export function FinanceSolutionsBlock({ onApply }: Props) {
  return (
    <>
      <IconTileGrid>
        {ADVICE_TILES.map((it) => (
          <IconTile
            key={it.id}
            icon={it.icon}
            title={it.title}
            body={it.body}
            pill={`${it.tag} · до ${formatRub(it.impactMln, 0)} млн ₽`}
            variant="default"
            rationale={it.rationale}
            onApply={it.apply ? () => onApply(it.apply!) : undefined}
          />
        ))}
      </IconTileGrid>

      <section id="services">
        <PageHeader
          title="Дополнительные сервисы"
          lead="Подключение по мере необходимости."
        />
        <IconTileGrid>
          {SECONDARY_SOLUTIONS.map((p) => (
            <IconTile
              key={p.id}
              icon={p.icon}
              title={p.name}
              body={p.note}
              pill={p.cta}
              variant="muted"
              href={p.id === 'subscriptions' ? '/finance#services' : undefined}
            />
          ))}
        </IconTileGrid>
      </section>

      <h2 className={fh.sectionTitle}>Анализ счёта 51 и РС</h2>
      <p className={fh.sectionLead}>
        Операционные сигналы без дублирования продуктов выше (демо-модель).
      </p>
      <div className={fh.recGrid}>
        {FINANCE_OPERATIONAL_RECS.map((r) => (
          <IconTile
            key={r.id}
            icon={r.icon}
            title={r.title}
            body={r.body}
            pill={r.pill}
            variant="default"
            href={r.href}
          />
        ))}
      </div>

      <p className={styles.lead} style={{ marginTop: 16, fontSize: 12 }}>
        Тариф РКО «Активные расчёты» и условия продуктов:{' '}
        <a href="https://alfabank.ru/sme/tariffs/" target="_blank" rel="noreferrer">
          alfabank.ru/sme/tariffs
        </a>
      </p>
    </>
  )
}
