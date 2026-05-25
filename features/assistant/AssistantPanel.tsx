import type { AssistantSection } from '../../layout/sectionFromPath'
import { HOLDING } from '../../data/rosagroholding'
import styles from './AssistantPanel.module.css'

const h = `Группа «${HOLDING.brand}» (15 юрлиц, зерно). `

const copy: Record<
  AssistantSection,
  { title: string; hint: string; chips: string[] }
> = {
  home: {
    title: 'Главная',
    hint:
      h +
      'Компактная панель: новости, KPI, конкуренты, погода, льготы региона и быстрые действия.',
    chips: ['Новости', 'Регион', 'Бенчмарк'],
  },
  finance: {
    title: 'Центр управления финансами',
    hint:
      h +
      'Потоки по 51, советы и продукты банка, анализ назначений платежей и риски контрагентов. Загрузите документы для уточнения рекомендаций.',
    chips: ['Счёт 51', 'Продукты', 'Риски'],
  },
  counterparties: {
    title: 'Контрагенты',
    hint: h + 'Топ поставщиков и покупателей; детали риска — по клику на строку.',
    chips: ['Поставщики', 'Покупатели', 'Оборачиваемость'],
  },
  contracts: {
    title: 'Договоры и контракты',
    hint:
      h +
      'Шаблоны, загрузка договора с ИИ-рисками и реферальная ссылка для контрагента.',
    chips: ['Шаблоны', 'ИИ-риски', 'Загрузка'],
  },
  ideas: {
    title: 'Идея',
    hint: h + 'Инновации для агробизнеса с эффектом в млн ₽ и истории успеха отрасли.',
    chips: ['Инновации', 'Эффект', 'Истории'],
  },
  club: {
    title: 'Клуб клиентов',
    hint: h + 'Поиск контрагента, отзывы о партнёрах и реферальная ссылка для приглашения в банк.',
    chips: ['Поиск', 'Отзывы', 'Реферал'],
  },
  settings: {
    title: 'Настройки',
    hint: h + 'Состав группы и вид деятельности (ОКВЭД). Сброс онбординга СПАРК — в демо.',
    chips: ['Группа', 'ОКВЭД', 'Сброс'],
  },
}

type Props = {
  section: AssistantSection
}

export function AssistantPanel({ section }: Props) {
  const c = copy[section]
  const isHome = section === 'home'

  return (
    <div className={`${styles.wrap} ${isHome ? styles.hero : ''}`}>
      <div className={styles.head}>
        <div className={styles.avatar} aria-hidden>
          АС
        </div>
        <div>
          <div className={styles.name}>Альфа-Советник</div>
          <div className={styles.status}>{c.title}</div>
        </div>
      </div>
      <div className={styles.bubble}>
        <strong>{c.title}</strong>
        <p>{c.hint}</p>
      </div>
      <div className={styles.chips}>
        {c.chips.map((chip) => (
          <span key={chip} className={styles.chip}>
            {chip}
          </span>
        ))}
      </div>
    </div>
  )
}
