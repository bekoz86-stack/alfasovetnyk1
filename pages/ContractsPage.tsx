import { useMemo, useState } from 'react'
import { CONTRACT_TEMPLATES } from '../data/homeDashboard'
import { GROUP_COMPANIES } from '../data/rosagroholding'
import { PageHeader } from '../components/ui/PageHeader'
import { UploadTile } from '../components/ui/UploadTile'
import styles from './Page.module.css'
import c from './ContractsPage.module.css'

const defaultCompany = GROUP_COMPANIES[0]!

const AI_RISK_HIGHLIGHTS = [
  {
    level: 'high',
    title: 'Штрафы и неустойки',
    text: 'П. 8.2: неустойка 0,15% в день без потолка — риск при задержке отгрузки на 5–7 дней в сезон.',
  },
  {
    level: 'high',
    title: 'Односторонний отказ',
    text: 'П. 11.1: заказчик вправе отказаться без компенсации затрат на подготовку урожая.',
  },
  {
    level: 'medium',
    title: 'Залог всего урожая',
    text: 'П. 5.4: залог по всему объёму зерна на элеваторе — ограничивает другие сделки и кредиты.',
  },
  {
    level: 'medium',
    title: 'Форс-мажор',
    text: 'П. 9: узкий перечень событий; засуха и эмбарго не указаны явно.',
  },
  {
    level: 'low',
    title: 'Подсудность',
    text: 'П. 12: споры в суде по месту нахождения контрагента — не Краснодарский край.',
  },
]

export function ContractsPage() {
  const [tplId, setTplId] = useState(CONTRACT_TEMPLATES[0]!.id)
  const [partyName, setPartyName] = useState(defaultCompany.name)
  const [partyInn, setPartyInn] = useState(defaultCompany.inn)
  const [partyKpp, setPartyKpp] = useState('231001001')
  const [body, setBody] = useState('')
  const [toast, setToast] = useState<string | null>(null)
  const [aiReport, setAiReport] = useState<string | null>(null)

  const tpl = CONTRACT_TEMPLATES.find((t) => t.id === tplId) ?? CONTRACT_TEMPLATES[0]!

  const boilerplate = useMemo(() => {
    return `ДОГОВОР № _____\n${tpl.title}\n\nг. Краснодар\t«____» __________ 2026 г.\n\nИсполнитель: ${partyName}, ИНН ${partyInn}, КПП ${partyKpp}\nЗаказчик: ________________________________\n\n1. Предмет договора\n…\n\n2. Цена и порядок расчётов\n…\n\n3. Ответственность сторон\n…\n\n(шаблон демо; отредактируйте текст ниже)`
  }, [tpl.title, partyName, partyInn, partyKpp])

  const fullText = body || boilerplate

  const applyTemplate = () => {
    setBody(boilerplate)
    setToast('Реквизиты подставлены в текст — можно править в поле ниже.')
    window.setTimeout(() => setToast(null), 3500)
  }

  const onContractUpload = (file: File) => {
    setAiReport(file.name)
    setToast(`Договор «${file.name}» проанализирован ИИ (демо).`)
    window.setTimeout(() => setToast(null), 3500)
  }

  return (
    <div>
      <PageHeader
        title="Договоры и контракты"
        lead="Шаблоны с предзаполнением реквизитов и загрузка своего договора с подсветкой рисков (демо)."
        actions={
          <UploadTile
            compact
            label="Загрузить договор"
            onFile={onContractUpload}
          />
        }
      />

      {aiReport && (
        <section className={`${styles.card} ${c.aiPanel}`}>
          <h3>ИИ-анализ рисков: {aiReport}</h3>
          <p className={styles.lead} style={{ fontSize: 13 }}>
            Ниже — типовые рисковые формулировки, которые сервис выделил бы в тексте (демо-сценарий).
          </p>
          <ul className={c.riskList}>
            {AI_RISK_HIGHLIGHTS.map((r) => (
              <li
                key={r.title}
                className={
                  r.level === 'high' ? c.riskHigh : r.level === 'medium' ? c.riskMedium : c.riskLow
                }
              >
                <strong>{r.title}</strong>
                <span>{r.text}</span>
              </li>
            ))}
          </ul>
          <span className={styles.pill}>Не юридическая экспертиза · демо</span>
        </section>
      )}

      <div className={c.grid}>
        {CONTRACT_TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`${c.tpl} ${tplId === t.id ? c.tplActive : ''}`}
            onClick={() => {
              setTplId(t.id)
              setBody('')
            }}
          >
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
          </button>
        ))}
      </div>

      <section className={c.editor}>
        <h2>Реквизиты и текст</h2>
        <div className={c.row2}>
          <div className={c.field}>
            <label htmlFor="party-name">Контрагент / наша сторона (предзаполнено)</label>
            <input
              id="party-name"
              className={c.input}
              value={partyName}
              onChange={(e) => setPartyName(e.target.value)}
            />
          </div>
          <div className={c.field}>
            <label htmlFor="party-inn">ИНН</label>
            <input
              id="party-inn"
              className={c.input}
              value={partyInn}
              onChange={(e) => setPartyInn(e.target.value)}
            />
          </div>
        </div>
        <div className={c.field}>
          <label htmlFor="party-kpp">КПП (пример)</label>
          <input
            id="party-kpp"
            className={c.input}
            value={partyKpp}
            onChange={(e) => setPartyKpp(e.target.value)}
            style={{ maxWidth: 200 }}
          />
        </div>
        <div className={c.actions}>
          <button type="button" className={c.btn} onClick={applyTemplate}>
            Подставить шаблон и реквизиты
          </button>
          <button type="button" className={`${c.btn} ${c.btnGhost}`} onClick={() => setBody('')}>
            Очистить поле текста
          </button>
        </div>
        <div className={c.field}>
          <label htmlFor="contract-body">Текст договора (редактирование)</label>
          <textarea
            id="contract-body"
            className={c.textarea}
            value={fullText}
            onChange={(e) => setBody(e.target.value)}
            spellCheck={false}
          />
        </div>
        {toast && <p className={c.toast}>{toast}</p>}
      </section>
    </div>
  )
}
