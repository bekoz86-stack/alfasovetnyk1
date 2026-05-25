export type FinanceRecommendation = {
  id: string
  icon: string
  title: string
  body: string
  pill: string
  href?: string
  priority?: 'high' | 'normal'
}

/** Аналитические рекомендации по 51 / РС без дублирования продуктовых плиток. */
export const FINANCE_OPERATIONAL_RECS: FinanceRecommendation[] = [
  {
    id: 'fixed-assets',
    icon: 'trend',
    title: 'Основные средства vs аренда',
    body: '3 единицы техники в лизинге; выкуп vs новый лизинг — экономия до 12 млн ₽/год при переходе на собственность.',
    pill: 'Назначения платежей',
  },
  {
    id: 'new-counterparty',
    icon: 'users',
    title: 'Новый контрагент в оборотах',
    body: 'ООО «ЧерноморЭкспорт Логистик» — первые платежи в мае; проверьте риски и лимиты.',
    pill: 'Перейти в карточку',
    href: '/counterparties?focus=2311145678',
  },
  {
    id: 'hedge',
    icon: 'chart',
    title: 'Хеджирование валюты',
    body: 'Открытая позиция ~4,2 млн USD; форвард на 90 дней снизит волатильность маржи.',
    pill: 'Курс USD/RUB',
  },
]

/** @deprecated Используйте FINANCE_OPERATIONAL_RECS */
export const FINANCE_RECOMMENDATIONS = FINANCE_OPERATIONAL_RECS

export const PAYROLL_PAYMENT_SAMPLES = [
  { date: '2025-05-05', amountMln: 42, purpose: 'Заработная плата за апрель' },
  { date: '2025-05-20', amountMln: 38, purpose: 'Заработная плата (аванс)' },
  { date: '2025-06-05', amountMln: 44, purpose: 'Заработная плата за май' },
]

export const LEASED_EQUIPMENT_COUNT = 3

export const BG_EXPIRY_DAYS = 47
