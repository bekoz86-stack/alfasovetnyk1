export type DemoTourStep = {
  path: string
  durationMs: number
  caption: string
}

/** Ровно 30 с: пошаговый обход всех разделов бокового меню. */
export const DEMO_TOUR_STEPS: DemoTourStep[] = [
  { path: '/', durationMs: 4000, caption: 'Главная — обзор группы и приоритеты' },
  {
    path: '/finance',
    durationMs: 5500,
    caption: 'Центр управления финансами — KPI, ликвидность и рекомендации',
  },
  {
    path: '/counterparties',
    durationMs: 4500,
    caption: 'Контрагенты — риски, оборачиваемость и меры снижения',
  },
  {
    path: '/contracts',
    durationMs: 4000,
    caption: 'Договоры и контракты — шаблоны и загрузка документов',
  },
  { path: '/ideas', durationMs: 4000, caption: 'Идея — отраслевой обзор и направления роста' },
  { path: '/club', durationMs: 4000, caption: 'Клуб клиентов — привилегии и реферальная программа' },
  {
    path: '/settings',
    durationMs: 4000,
    caption: 'Настройки — состав группы и вид бизнеса',
  },
]

export const DEMO_TOUR_TOTAL_MS = DEMO_TOUR_STEPS.reduce((s, step) => s + step.durationMs, 0)
