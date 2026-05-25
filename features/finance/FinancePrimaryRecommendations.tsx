import { PRIMARY_SOLUTIONS } from '../../data/solutionsCatalog'
import type { CreditApplyConfig } from '../../data/creditApply'
import { PageHeader } from '../../components/ui/PageHeader'
import { IconTile } from '../../components/ui/IconTile'
import { IconTileGrid } from '../../components/ui/IconTileGrid'

type Props = {
  onApply: (config: CreditApplyConfig) => void
}

export function FinancePrimaryRecommendations({ onApply }: Props) {
  return (
    <>
      <PageHeader
        title="Рекомендации"
        lead="Продукты Альфа-Банка по скорингу демо-профиля — с подачей заявки."
      />
      <IconTileGrid>
        {PRIMARY_SOLUTIONS.map((p) => (
          <IconTile
            key={p.id}
            icon={p.icon}
            title={p.name}
            body={p.note}
            pill={
              p.badge
                ? `${p.badge} · ${p.fitScore}%`
                : `Соответствие: ${p.fitScore}% · ${p.cta}`
            }
            variant="primary"
            rationale={p.rationale}
            onApply={p.apply ? () => onApply(p.apply!) : undefined}
          />
        ))}
      </IconTileGrid>
    </>
  )
}
