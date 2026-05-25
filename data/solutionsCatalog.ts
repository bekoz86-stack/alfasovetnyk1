import type { CreditApplyConfig } from './creditApply'
import type { RecommendationRationale } from './recommendationRationale'

export type SolutionOffer = {
  id: string
  icon: string
  name: string
  note: string
  cta: string
  fitScore?: number
  tier: 'primary' | 'secondary'
  badge?: string
  apply?: CreditApplyConfig
  rationale?: RecommendationRationale
}

export const PRIMARY_SOLUTIONS: SolutionOffer[] = [
  {
    id: 'overdraft',
    icon: 'wallet',
    tier: 'primary',
    name: 'Овердрафт на расчётный счёт группы',
    note: 'До 385 млн ₽ на мостовой период 45 дней под отгрузку и экспортные контракты.',
    cta: 'Заполнить заявку',
    fitScore: 96,
    badge: 'Рекомендуем',
    rationale: {
      analyzed: 'Выписки 51, 13 недель',
      signals: 'Минус net, отток 118 млн',
      conclusion: 'Овердрафт 385 млн',
    },
    apply: {
      productLabel: 'Овердрафт на расчётный счёт',
      amountMln: 385,
      termMonths: 45,
      purpose: 'Мостовое финансирование под подтверждённую отгрузку и экспортные контракты группы.',
    },
  },
  {
    id: 'vkl-harvest',
    icon: 'trend',
    tier: 'primary',
    name: 'ВКЛ «Уборочная кампания»',
    note: 'Лимит 1,2 млрд ₽ на сезон закупки ГСМ и запчастей с поэтапным траншем.',
    cta: 'Запросить условия',
    fitScore: 91,
    rationale: {
      analyzed: 'Обороты 51, склад ГСМ',
      signals: 'Пик списаний, +12% запас',
      conclusion: 'ВКЛ 1,2 млрд',
    },
    apply: {
      productLabel: 'Возобновляемая кредитная линия',
      amountMln: 1200,
      termMonths: 12,
      purpose: 'Сезонное финансирование закупки ГСМ и запчастей на период уборочной кампании.',
    },
  },
  {
    id: 'accreditive',
    icon: 'globe',
    tier: 'primary',
    name: 'Валютный аккредитив на семена',
    note: 'До 18 млн USD под контракты поставщиков ЕС и Турции.',
    cta: 'Отправить запрос',
    fitScore: 84,
    rationale: {
      analyzed: 'ВЭД, валютная позиция',
      signals: 'Импорт семян, FX 4,2 млн',
      conclusion: 'Аккредитив 18 млн USD',
    },
    apply: {
      productLabel: 'Валютный аккредитив',
      amountMln: 18,
      amountNote: '18 млн USD',
      termMonths: 6,
      purpose: 'Расчёты с иностранными поставщиками семян (ЕС, Турция) под импортные контракты.',
    },
  },
  {
    id: 'bg-tender',
    icon: 'shield',
    tier: 'primary',
    name: 'Банковская гарантия на тендер',
    note: 'Обеспечение заявки и исполнения контракта госзакупки зерна — лимит до 420 млн ₽.',
    cta: 'Рассчитать БГ',
    fitScore: 89,
    badge: 'Тендер в июле',
    rationale: {
      analyzed: 'Тендеры, лимиты БГ',
      signals: 'Тендер июль, БГ 47 дн',
      conclusion: 'БГ до 420 млн',
    },
    apply: {
      productLabel: 'Банковская гарантия',
      amountMln: 420,
      termMonths: 12,
      purpose: 'Обеспечение заявки и исполнения контракта госзакупки зерна (тендер, июль 2026).',
    },
  },
]

export const SECONDARY_SOLUTIONS: SolutionOffer[] = [
  {
    id: 'acquiring',
    icon: 'card',
    tier: 'secondary',
    name: 'Эквайринг',
    note: 'Приём безналичной оплаты на элеваторе и в офисе продаж — ставка от 1,2%.',
    cta: 'Подключить',
  },
  {
    id: 'payroll',
    icon: 'users',
    tier: 'secondary',
    name: 'Зарплатный проект',
    note: 'Массовые выплаты сотрудникам без комиссии при зачислении на карты Альфа-Банка.',
    cta: 'Открыть проект',
  },
  {
    id: 'subscriptions',
    icon: 'star',
    tier: 'secondary',
    name: 'Подписки для бизнеса',
    note: 'Альфа-Бизнес Онлайн, отчётность в ФНС, юридическая поддержка и страхование в одном пакете.',
    cta: 'Сравнить пакеты',
  },
  {
    id: 'rko',
    icon: 'wallet',
    tier: 'secondary',
    name: 'РКО «Активные расчёты»',
    note: '3 690 ₽/мес · 50 платежей юрлицам бесплатно · переводы физлицам 0% до 200 000 ₽ (тарифы Альфа-Банка для активного бизнеса).',
    cta: 'Тариф на alfabank.ru',
  },
]
