import { useCallback, useMemo, useState } from 'react'
import { FinancePrimaryRecommendations } from '../features/finance/FinancePrimaryRecommendations'
import { FinanceSolutionsBlock } from '../features/finance/FinanceSolutionsBlock'
import { CreditApplicationModal } from '../features/credit/CreditApplicationModal'
import type { CreditApplyConfig } from '../data/creditApply'
import { LiquidityChart } from '../components/LiquidityChart'
import { FinancialsByYearTable } from '../components/FinancialsByYearTable'
import { RevenueMatrixTable } from '../components/RevenueMatrixTable'
import { ChartsToolbar } from '../components/charts/ChartsToolbar'
import { PageHeader } from '../components/ui/PageHeader'
import { UploadTile } from '../components/ui/UploadTile'
import { NoticeBanner } from '../components/ui/NoticeBanner'
import { CounterpartyRowCard } from '../features/counterparties/CounterpartyRowCard'
import { RiskModal } from '../features/counterparties/RiskModal'
import { useOnboarding } from '../context/useOnboarding'
import { useChartsPreferences } from '../features/charts/useChartsPreferences'
import { CONSOLIDATED, GROUP_COMPANIES, HOLDING } from '../data/rosagroholding'
import { TOP_BUYERS, TOP_SUPPLIERS, type CounterpartyPaneRow } from '../data/counterpartiesPane'
import { formatMlnRub, formatRub } from '../lib/formatRub'
import styles from './Page.module.css'
import fh from './FinanceHubPage.module.css'
import cp from './CounterpartiesPage.module.css'

export function FinanceHubPage() {
  const { selectedCompanyIds } = useOnboarding()
  const { prefs, setEntityId, resetPrefs } = useChartsPreferences()
  const [detail, setDetail] = useState<CounterpartyPaneRow | null>(null)
  const [uploadToast, setUploadToast] = useState<string | null>(null)
  const [applyConfig, setApplyConfig] = useState<CreditApplyConfig | null>(null)
  const [applyToast, setApplyToast] = useState<string | null>(null)
  const closeModal = useCallback(() => setDetail(null), [])

  const openApply = useCallback((config: CreditApplyConfig) => {
    setApplyConfig(config)
  }, [])

  const onApplySubmitted = () => {
    setApplyToast('Заявка отправлена в банк (демо). Менеджер свяжется в течение 1 рабочего дня.')
    window.setTimeout(() => setApplyToast(null), 4500)
  }

  const onUpload = () => {
    setUploadToast('Документ принят (демо). Рекомендации обновятся после анализа.')
    window.setTimeout(() => setUploadToast(null), 4000)
  }

  const selectedSet = useMemo(() => new Set(selectedCompanyIds), [selectedCompanyIds])
  const companiesForMatrix = useMemo(
    () =>
      selectedCompanyIds.length
        ? GROUP_COMPANIES.filter((c) => selectedSet.has(c.id))
        : GROUP_COMPANIES,
    [selectedCompanyIds.length, selectedSet],
  )

  const c25 = CONSOLIDATED['2025']

  const allCp = [...TOP_SUPPLIERS, ...TOP_BUYERS]
  const hiRisk = allCp.filter((x) => x.risk === 'high')
  const medRisk = allCp.filter((x) => x.risk === 'medium')
  const topRiskRows = [...hiRisk, ...medRisk].slice(0, 4)
  const hiRiskNames = hiRisk.map((x) => x.name).join(' · ')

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
      <PageHeader
        title="Центр управления финансами"
        lead={`Потоки по счёту 51 и РС, продукты и советы Альфа-Банка для ${HOLDING.brand}: визуализация, рекомендации и риски контрагентов (демо).`}
        actions={
          <UploadTile compact label="Загрузить документы" onFile={onUpload} />
        }
      />

      <NoticeBanner>
        Для более точных рекомендаций загрузите финансовые документы: баланс, ОФР, выписки по
        расчётным счетам. Анализ выполняется в демо-режиме без передачи на сервер.
      </NoticeBanner>

      {uploadToast && <p className={styles.pill}>{uploadToast}</p>}

      <div className={`${styles.kpiRow} ${fh.kpiStrip}`}>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>OCF 2025</div>
          <div className={styles.kpiValue}>{formatRub(c25.operatingCashFlow, 0)}</div>
          <div className={styles.kpiHint}>млн ₽</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>Выручка внешняя</div>
          <div className={styles.kpiValue}>{formatMlnRub(c25.revenueExternal)}</div>
          <div className={styles.kpiHint}>2025</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>Дебиторка</div>
          <div className={styles.kpiValue}>{formatRub(c25.receivables, 0)}</div>
          <div className={styles.kpiHint}>млн ₽</div>
        </div>
        <div className={styles.kpi}>
          <div className={styles.kpiLabel}>Контрагенты в риске</div>
          <div className={`${styles.kpiValue} ${fh.kpiRiskNames}`}>{hiRiskNames}</div>
          <div className={styles.kpiHint}>высокий риск · топ поставщики и покупатели</div>
        </div>
      </div>

      <FinancePrimaryRecommendations onApply={openApply} />
      {applyToast && <p className={styles.pill}>{applyToast}</p>}

      <h2 className={fh.sectionTitle}>Денежный поток (счёт 51)</h2>
      <p className={fh.sectionLead}>
        Анализ поступлений и списаний по расчётным счетам; внутригрупповые переводы исключены после
        подтверждения состава в СПАРК.
      </p>

      <ChartsToolbar
        entityId={prefs.entityId}
        liquidityOnly
        onEntityChange={setEntityId}
        onReset={resetPrefs}
      />

      <LiquidityChart entityId={prefs.entityId} />

      <FinanceSolutionsBlock onApply={openApply} />

      {applyConfig && (
        <CreditApplicationModal
          config={applyConfig}
          onClose={() => setApplyConfig(null)}
          onSubmitted={onApplySubmitted}
        />
      )}

      <section className={fh.riskPanel}>
        <div className={fh.riskPanelHead}>Риски контрагентов</div>
        <div className={fh.riskSummary} style={{ padding: '12px 16px' }}>
          <span>
            Высокий риск: <strong>{hiRisk.length}</strong>
          </span>
          <span>
            Средний: <strong>{medRisk.length}</strong>
          </span>
          <span>Наведите на иконку — сводка по контрагенту</span>
        </div>
        <div className={cp.list}>
          {topRiskRows.map((r) => (
            <CounterpartyRowCard key={`${r.inn}-${r.segment}`} row={r} onOpen={setDetail} />
          ))}
        </div>
      </section>

      {detail && (
        <RiskModal row={detail} onClose={closeModal} titleId={`fh-risk-${detail.inn}`} />
      )}

      <FinancialsByYearTable
        title="Ключевые строки ОФР и денежный поток (консолидировано)"
        subtitle="Показатели в млн ₽, после устранения внутригрупповой выручки."
        data={CONSOLIDATED}
        extraRow={elimRow}
        footnote="2026 — прогноз сервиса. Источник: синтетическая отчётность демо-группы."
      />

      <RevenueMatrixTable companies={companiesForMatrix} />
    </div>
  )
}
