import type { CreditApplyConfig } from './creditApply'
import type { RecommendationRationale } from './recommendationRationale'

export type AdviceTile = {
  id: string
  icon: string
  title: string
  body: string
  tag: string
  impactMln: number
  apply?: CreditApplyConfig
  rationale?: RecommendationRationale
}

export const ADVICE_TILES: AdviceTile[] = [
  {
    id: 'inventory-gsm',
    icon: 'chart',
    title: 'Оптимизировать склад ГСМ перед уборкой',
    body: 'Остатки дизтоплива на 12% выше сезона; часть можно реализовать смежному СПК.',
    tag: 'Оборотный капитал',
    impactMln: 34,
    rationale: {
      analyzed: 'Склад ГСМ, сезон',
      signals: 'Запас +12%, 34 млн',
      conclusion: 'Продать излишек СПК',
    },
  },
  {
    id: 'covenant',
    icon: 'shield',
    title: 'Рефинансировать ковенант Net debt / EBITDA',
    body: 'Прогноз 2,9× в 2026; досрочное погашение транша 90 млн ₽ вернёт запас.',
    tag: 'Долг',
    impactMln: 90,
    rationale: {
      analyzed: 'Ковенанты, ОФР 2026',
      signals: 'Net debt/EBITDA 2,9×',
      conclusion: 'Погасить транш 90 млн',
    },
  },
  {
    id: 'receivables',
    icon: 'users',
    title: 'Снизить концентрацию дебиторки',
    body: 'Топ-3 экспортёра — 41% дебиторки; аккредитив или факторинг до 600 млн ₽.',
    tag: 'Контрагенты',
    impactMln: 600,
    rationale: {
      analyzed: 'Топ покупатели, оборачиваемость',
      signals: 'Топ-3 — 41% дебиторки',
      conclusion: 'Факторинг 600 млн',
    },
    apply: {
      productLabel: 'Факторинг / кредитная линия',
      amountMln: 600,
      termMonths: 12,
      purpose:
        'Снижение концентрации дебиторки на топ-3 экспортёров; финансирование под уступку денежных требований.',
    },
  },
]

export type BankTerm = {
  id: string
  icon: string
  term: string
  short: string
  definition: string
}

export const BANK_TERMS: BankTerm[] = [
  {
    id: 'overdraft',
    icon: 'wallet',
    term: 'Овердрафт',
    short: 'Краткий лимит на р/с',
    definition:
      'Кредитная линия на расчётном счёте: банк покрывает кассовый разрыв в пределах лимита; проценты — только на использованную сумму.',
  },
  {
    id: 'vkl',
    icon: 'trend',
    term: 'ВКЛ',
    short: 'Возобновляемая кредитная линия',
    definition:
      'Лимит, который можно использовать, погашать и снова брать в рамках согласованного периода — удобно под сезонные закупки.',
  },
  {
    id: 'accreditive',
    icon: 'globe',
    term: 'Аккредитив',
    short: 'Расчёты с иностранным контрагентом',
    definition:
      'Банк гарантирует платёж поставщику при выполнении условий документов — снижает риск в ВЭД-сделках.',
  },
  {
    id: 'bg',
    icon: 'shield',
    term: 'Банковская гарантия',
    short: 'Обеспечение обязательств',
    definition:
      'Обязательство банка выплатить сумму бенефициару, если клиент не исполнил контракт (тендер, таможня, аренда).',
  },
  {
    id: 'hedge',
    icon: 'chart',
    term: 'Хеджирование',
    short: 'Защита от валютного риска',
    definition:
      'Форвард или опцион фиксирует курс валюты на дату расчёта — выручка в USD не «съедается» ослаблением рубля.',
  },
  {
    id: 'dso',
    icon: 'users',
    term: 'Оборачиваемость (дн)',
    short: 'Дни оборачиваемости дебиторки',
    definition:
      'Среднее число дней от отгрузки до поступления денег от покупателя; рост оборачиваемости — сигнал задержек оплаты.',
  },
  {
    id: 'covenant-term',
    icon: 'doc',
    term: 'Ковенант',
    short: 'Финансовое условие кредита',
    definition:
      'Порог по коэффициентам (долг/EBITDA, маржа и т.д.): при нарушении банк может изменить ставку или потребовать досрочного погашения.',
  },
  {
    id: 'factoring',
    icon: 'card',
    term: 'Факторинг',
    short: 'Ускорение поступлений от дебиторов',
    definition:
      'Банк финансирует поставщика под уступку денежного требования к покупателю — деньги раньше срока оплаты по договору.',
  },
]
