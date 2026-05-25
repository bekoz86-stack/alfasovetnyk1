import { useMemo, useState } from 'react'
import { GROUP_COMPANIES, HOLDING, type GroupCompany } from '../../data/rosagroholding'
import {
  ONBOARDING_ACTIVITY_OPTIONS,
  SPARK_PRIMARY_OKVED,
  defaultSecondaryOkvedCodes,
  okvedLabel,
} from '../../data/okvedCatalog'
import { useOnboarding } from '../../context/useOnboarding'
import styles from './GroupConfirmModal.module.css'

type AddedCompany = GroupCompany & { isCustom?: boolean }

function normalizeInn(raw: string): string {
  return raw.replace(/\D/g, '')
}

function demoCompanyFromInn(inn: string): AddedCompany {
  return {
    id: `custom-${inn}`,
    name: `Организация (ИНН ${inn})`,
    inn,
    ogrn: '—',
    role: 'Добавлена пользователем',
    okved: HOLDING.mainOkved,
    share2025Pct: 0,
    fs: GROUP_COMPANIES[0]!.fs,
    isCustom: true,
  }
}

export function GroupConfirmModal() {
  const { completeOnboarding } = useOnboarding()
  const [extraCompanies, setExtraCompanies] = useState<AddedCompany[]>([])
  const [excludeExternal, setExcludeExternal] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(GROUP_COMPANIES.map((c) => [c.id, true])),
  )
  const [activityCode, setActivityCode] = useState(SPARK_PRIMARY_OKVED.code)
  const [innInput, setInnInput] = useState('')
  const [error, setError] = useState<string | null>(null)

  const rows = useMemo(
    () => [...GROUP_COMPANIES, ...extraCompanies],
    [extraCompanies],
  )

  const toggleExclude = (id: string) => {
    setExcludeExternal((prev) => ({ ...prev, [id]: !prev[id] }))
    setError(null)
  }

  const addByInn = () => {
    const inn = normalizeInn(innInput)
    if (inn.length !== 10 && inn.length !== 12) {
      setError('Укажите ИНН из 10 или 12 цифр.')
      return
    }
    if (rows.some((c) => c.inn === inn)) {
      setError('Организация с таким ИНН уже в списке.')
      return
    }
    const company = demoCompanyFromInn(inn)
    setExtraCompanies((prev) => [...prev, company])
    setExcludeExternal((prev) => ({ ...prev, [company.id]: true }))
    setInnInput('')
    setError(null)
  }

  const confirm = () => {
    if (rows.length === 0) {
      setError('Добавьте хотя бы одну организацию.')
      return
    }
    const activity = ONBOARDING_ACTIVITY_OPTIONS.find((o) => o.code === activityCode)
    completeOnboarding({
      companyIds: rows.map((c) => c.id),
      primaryOkved: activityCode,
      secondaryOkved: defaultSecondaryOkvedCodes(),
      activityLabel: activity?.title ?? okvedLabel(activityCode),
    })
  }

  return (
    <div className={styles.backdrop} role="presentation">
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="group-modal-title"
      >
        <h1 id="group-modal-title" className={styles.title}>
          Уточните данные
        </h1>

        <section className={styles.okvedBlock}>
          <label htmlFor="activity-select" className={styles.okvedTitle}>
            Вид бизнеса
          </label>
          <select
            id="activity-select"
            className={styles.select}
            value={activityCode}
            onChange={(e) => setActivityCode(e.target.value)}
          >
            {ONBOARDING_ACTIVITY_OPTIONS.map((o) => (
              <option key={o.code} value={o.code}>
                {okvedLabel(o.code)}
              </option>
            ))}
          </select>
        </section>

        <p className={styles.lead}>
          Чтобы анализ денежных потоков и прогнозы были точнее, мы исключаем внутригрупповые
          переводы между организациями.
        </p>
        <p className={styles.lead}>
          Ниже показан предварительный список компаний, чья выручка не будет учтена во внешней
          выручке. Если выручку компании необходимо учесть как внешнюю выручку, снимите с неё
          выделение.
        </p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: 56 }}>Исключаем из внешней выручки</th>
                <th>Организация</th>
                <th>Роль</th>
                <th>ОКВЭД 2</th>
                <th>ИНН</th>
                <th>ОГРН</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id}>
                  <td>
                    <label className={styles.row}>
                      <input
                        type="checkbox"
                        checked={Boolean(excludeExternal[c.id])}
                        onChange={() => toggleExclude(c.id)}
                        aria-label={`Исключить ${c.name} из внешней выручки`}
                      />
                    </label>
                  </td>
                  <td>{c.name}</td>
                  <td className={styles.small}>{c.role}</td>
                  <td className={styles.mono}>{c.okved}</td>
                  <td className={styles.mono}>{c.inn}</td>
                  <td className={styles.mono}>{c.ogrn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.addCompany}>
          <label htmlFor="add-inn" className={styles.addLabel}>
            Добавить организацию по ИНН
          </label>
          <div className={styles.addRow}>
            <input
              id="add-inn"
              className={styles.innInput}
              type="text"
              inputMode="numeric"
              placeholder="10 или 12 цифр"
              value={innInput}
              onChange={(e) => setInnInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addByInn()}
            />
            <button type="button" className={styles.addBtn} onClick={addByInn}>
              Добавить
            </button>
          </div>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={confirm}>
            Подтвердить
          </button>
        </div>
      </div>
    </div>
  )
}
