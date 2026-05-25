/**
 * Вымышленный демо-датасет группы «РОСАГРОХОЛДИНГ» (зерно).
 * Цифры согласованы между разделами прототипа и не являются отчётностью реальной организации.
 */

export const HOLDING = {
  legalName: 'АО «РОСАГРОХОЛДИНГ»',
  brand: 'РОСАГРОХОЛДИНГ',
  mainOkved: '01.11',
  activity:
    'Выращивание зерновых (кроме риса), бобовых культур и семян масличных культур; оптовая торговля зерном, масличным сырьём и кормами для животных',
  hq: 'Краснодар, Россия',
  /** Регион для погоды и льгот (демо). */
  regionCity: 'Краснодар',
  regionSubject: 'Краснодарский край',
  employeesGroup: 1840,
  landBankHa: 126_400,
} as const

export type FsYear = '2023' | '2024' | '2025' | '2026'

export type CompanyFs = {
  revenue: number
  costOfSales: number
  grossProfit: number
  ebitda: number
  ebit: number
  netProfit: number
  totalAssets: number
  equity: number
  interestBearingDebt: number
  operatingCashFlow: number
  receivables: number
  payables: number
  inventory: number
}

export type GroupCompany = {
  id: string
  name: string
  inn: string
  ogrn: string
  role: string
  okved: string
  /** Доля выручки группы 2025, % */
  share2025Pct: number
  fs: Record<FsYear, CompanyFs>
}

/** Сводка группы (после исключения внутригрупповых оборотов, млн руб.) */
export type ConsolidatedFs = CompanyFs & { revenueExternal: number; eliminations: number }

const y = (partial: Partial<CompanyFs> & Pick<CompanyFs, 'revenue'>): CompanyFs => {
  const revenue = partial.revenue
  const costOfSales = partial.costOfSales ?? revenue * 0.82
  const grossProfit = partial.grossProfit ?? revenue - costOfSales
  const ebitda = partial.ebitda ?? grossProfit * 0.42
  const ebit = partial.ebit ?? ebitda * 0.78
  const netProfit = partial.netProfit ?? ebit * 0.62
  const totalAssets = partial.totalAssets ?? revenue * 0.55
  const equity = partial.equity ?? totalAssets * 0.34
  const interestBearingDebt = partial.interestBearingDebt ?? totalAssets * 0.28
  const operatingCashFlow = partial.operatingCashFlow ?? ebitda * 0.58
  const receivables = partial.receivables ?? revenue * 0.14
  const payables = partial.payables ?? revenue * 0.11
  const inventory = partial.inventory ?? revenue * 0.09
  return {
    revenue,
    costOfSales,
    grossProfit,
    ebitda,
    ebit,
    netProfit,
    totalAssets,
    equity,
    interestBearingDebt,
    operatingCashFlow,
    receivables,
    payables,
    inventory,
  }
}

const scale = (base: CompanyFs, factor: number): CompanyFs => ({
  revenue: Math.round(base.revenue * factor),
  costOfSales: Math.round(base.costOfSales * factor),
  grossProfit: Math.round(base.grossProfit * factor),
  ebitda: Math.round(base.ebitda * factor),
  ebit: Math.round(base.ebit * factor),
  netProfit: Math.round(base.netProfit * factor),
  totalAssets: Math.round(base.totalAssets * factor),
  equity: Math.round(base.equity * factor),
  interestBearingDebt: Math.round(base.interestBearingDebt * factor),
  operatingCashFlow: Math.round(base.operatingCashFlow * factor),
  receivables: Math.round(base.receivables * factor),
  payables: Math.round(base.payables * factor),
  inventory: Math.round(base.inventory * factor),
})

/** Базовая выручка 2025 по компаниям (млн руб.), сумма ≈ 10 180 */
const REV_2025: Record<string, number> = {
  ra_trade: 2650,
  kuban_zerno: 1180,
  elevator_yug: 920,
  stepnoe: 780,
  rostov_zk: 710,
  volga_sbyt: 650,
  log_zerno: 520,
  saratov_exp: 490,
  omsk_terminal: 455,
  tambov_hleb: 420,
  urozhay_kub: 395,
  altay_prom: 360,
  priazovye: 340,
  center_mgmt: 280,
  ra_fin: 30,
}

const f2023 = 0.74
const f2024 = 0.89
const f2026 = 1.047

function yearFs(id: keyof typeof REV_2025, year: FsYear): CompanyFs {
  const r25 = REV_2025[id]
  const r =
    year === '2023'
      ? r25 * f2023
      : year === '2024'
        ? r25 * f2024
        : year === '2025'
          ? r25
          : r25 * f2026
  const margin =
    id === 'ra_trade' || id === 'volga_sbyt' || id === 'saratov_exp'
      ? 0.045
      : id === 'center_mgmt' || id === 'ra_fin'
        ? 0.22
        : 0.068
  const base = y({
    revenue: Math.round(r),
    costOfSales: Math.round(r * (1 - margin)),
  })
  if (id === 'ra_fin') {
    return scale(
      y({
        revenue: Math.round(r),
        costOfSales: Math.round(r * 0.35),
        grossProfit: Math.round(r * 0.65),
        ebitda: Math.round(r * 0.48),
      }),
      1,
    )
  }
  return base
}

const ids = Object.keys(REV_2025) as (keyof typeof REV_2025)[]

const companiesBuilt: GroupCompany[] = ids.map((id) => {
  const meta: Record<
    string,
    { name: string; inn: string; ogrn: string; role: string; okved: string }
  > = {
    ra_trade: {
      name: 'АО «РосАгроТрейд»',
      inn: '2311298765',
      ogrn: '1232300012345',
      role: 'Экспорт и оптовая торговля зерном',
      okved: '46.21',
    },
    kuban_zerno: {
      name: 'ООО «Кубань-Зерно Плюс»',
      inn: '2312045678',
      ogrn: '1242300023456',
      role: 'Закупка и реализация зерна, трейдинг',
      okved: '46.21',
    },
    elevator_yug: {
      name: 'ООО «Элеватор Юг»',
      inn: '2313156789',
      ogrn: '1152300034567',
      role: 'Хранение, сушка, отгрузка вагонами',
      okved: '52.10',
    },
    stepnoe: {
      name: 'ООО СПК «Степные нивы»',
      inn: '6102012345',
      ogrn: '1166100045678',
      role: 'Выращивание пшеницы, ячменя, подсолнечника',
      okved: '01.11',
    },
    rostov_zk: {
      name: 'АО «Ростовская зерновая компания»',
      inn: '6167089012',
      ogrn: '1026100056789',
      role: 'Выращивание зерновых, частичная переработка',
      okved: '01.11',
    },
    volga_sbyt: {
      name: 'ООО «ВолгаАгроСбыт»',
      inn: '6316012345',
      ogrn: '1136300067890',
      role: 'Региональные продажи зерна и масличных',
      okved: '46.21',
    },
    log_zerno: {
      name: 'ООО «ЛогистикЗерно Юг»',
      inn: '2314227890',
      ogrn: '1142300078901',
      role: 'Ж/д и автологистика зерна',
      okved: '49.20',
    },
    saratov_exp: {
      name: 'ООО «Саратов-Агроэкспорт»',
      inn: '6450019876',
      ogrn: '1256400089012',
      role: 'Экспортные контракты, фасовка в биг-бэги',
      okved: '46.21',
    },
    omsk_terminal: {
      name: 'АО «Омский зерновой терминал»',
      inn: '5506123456',
      ogrn: '1025500090123',
      role: 'Транзитное хранение, отгрузка в Азию',
      okved: '52.10',
    },
    tambov_hleb: {
      name: 'ООО «ТамбовХлебИнвест»',
      inn: '6829012345',
      ogrn: '1168200101234',
      role: 'Выращивание и закупка зерна для мукомольных сделок',
      okved: '01.11',
    },
    urozhay_kub: {
      name: 'ООО «Урожай-Кубань»',
      inn: '2315338901',
      ogrn: '1172300112345',
      role: 'Сельхозпроизводство, работы по уборке',
      okved: '01.11',
    },
    altay_prom: {
      name: 'ООО «АлтайЗерноПром»',
      inn: '2225012345',
      ogrn: '1182200123456',
      role: 'Выращивание и сушка зерна на Алтае',
      okved: '01.11',
    },
    priazovye: {
      name: 'ООО «Приазовье-Зерно»',
      inn: '6119012345',
      ogrn: '1196100134567',
      role: 'Выращивание, поставки на элеваторы группы',
      okved: '01.11',
    },
    center_mgmt: {
      name: 'ООО «ЦентрАгроХолдинг Управление»',
      inn: '7704358129',
      ogrn: '1207700145678',
      role: 'Управляющая компания, IT, закупки ГСМ',
      okved: '70.10',
    },
    ra_fin: {
      name: 'АО «РосАгроФинанс»',
      inn: '7704987654',
      ogrn: '1217700156789',
      role: 'Казначейство группы, финансирование оборотного капитала',
      okved: '64.19',
    },
  }

  const m = meta[id]
  const totalRev = Object.values(REV_2025).reduce((a, b) => a + b, 0)
  const share = (REV_2025[id] / totalRev) * 100

  return {
    id,
    name: m.name,
    inn: m.inn,
    ogrn: m.ogrn,
    role: m.role,
    okved: m.okved,
    share2025Pct: Math.round(share * 10) / 10,
    fs: {
      '2023': yearFs(id, '2023'),
      '2024': yearFs(id, '2024'),
      '2025': yearFs(id, '2025'),
      '2026': yearFs(id, '2026'),
    },
  }
})

export const GROUP_COMPANIES: GroupCompany[] = companiesBuilt

const sumFs = (rows: CompanyFs[]): CompanyFs => ({
  revenue: rows.reduce((s, r) => s + r.revenue, 0),
  costOfSales: rows.reduce((s, r) => s + r.costOfSales, 0),
  grossProfit: rows.reduce((s, r) => s + r.grossProfit, 0),
  ebitda: rows.reduce((s, r) => s + r.ebitda, 0),
  ebit: rows.reduce((s, r) => s + r.ebit, 0),
  netProfit: rows.reduce((s, r) => s + r.netProfit, 0),
  totalAssets: rows.reduce((s, r) => s + r.totalAssets, 0),
  equity: rows.reduce((s, r) => s + r.equity, 0),
  interestBearingDebt: rows.reduce((s, r) => s + r.interestBearingDebt, 0),
  operatingCashFlow: rows.reduce((s, r) => s + r.operatingCashFlow, 0),
  receivables: rows.reduce((s, r) => s + r.receivables, 0),
  payables: rows.reduce((s, r) => s + r.payables, 0),
  inventory: rows.reduce((s, r) => s + r.inventory, 0),
})

function consolidate(year: FsYear): ConsolidatedFs {
  const raw = sumFs(GROUP_COMPANIES.map((c) => c.fs[year]))
  const eliminations = Math.round(raw.revenue * 0.015)
  const revenueExternal = raw.revenue - eliminations
  const scaleDown = revenueExternal / raw.revenue
  const scaled = scale(raw, scaleDown)
  return {
    ...scaled,
    revenue: revenueExternal,
    revenueExternal,
    eliminations,
  }
}

export const CONSOLIDATED: Record<FsYear, ConsolidatedFs> = {
  '2023': consolidate('2023'),
  '2024': consolidate('2024'),
  '2025': consolidate('2025'),
  '2026': consolidate('2026'),
}

/** Рекомендуемый овердрафт (руб.) — мост на пик выплат после отгрузки вагонов */
export const RECOMMENDED_OVERDRAFT_RUB = 385_000_000

export const MONTHLY_NET_LIQUIDITY_MLN: {
  month: string
  fact: number | null
  forecast: number | null
}[] = [
    { month: 'янв.', fact: 412, forecast: null },
    { month: 'фев.', fact: 355, forecast: null },
    { month: 'мар.', fact: 501, forecast: null },
    { month: 'апр.', fact: 268, forecast: null },
    { month: 'май', fact: 189, forecast: null },
    { month: 'июн.', fact: -42, forecast: -118 },
    { month: 'июл.', fact: null, forecast: 210 },
    { month: 'авг.', fact: null, forecast: 445 },
    { month: 'сен.', fact: null, forecast: 890 },
    { month: 'окт.', fact: null, forecast: 620 },
    { month: 'ноя.', fact: null, forecast: 380 },
    { month: 'дек.', fact: null, forecast: 290 },
  ]

export const COUNTERPARTIES = [
  {
    name: 'АО «ЮгФосАгро»',
    inn: '2310034567',
    segment: 'Поставщик удобрений',
    dso: 48,
    overduePct: 0,
    limitMln: 420,
    risk: 'Низкий',
    tip: 'Платёжная дисциплина стабильная; можно закрепить годовой рамочный договор со скидкой за предоплату.',
  },
  {
    name: 'ООО «ЧерноморЭкспорт Логистик»',
    inn: '2311145678',
    segment: 'Перевалка и фрахт',
    dso: 62,
    overduePct: 2.1,
    limitMln: 180,
    risk: 'Средний',
    tip: 'Рост оборачиваемости на фоне сезона — предложить график с авансом 30% на июньские отгрузки.',
  },
  {
    name: 'АО «ЕвразСталь Снаб»',
    inn: '7708123456',
    segment: 'Запчасти к ж/д технике',
    dso: 71,
    overduePct: 5.4,
    limitMln: 65,
    risk: 'Повышенный',
    tip: 'Есть просрочка >5 дней по двум накладным; сузить отсрочку до 21 дня или перейти на аккредитив.',
  },
  {
    name: 'ООО «КубаньТехСервис»',
    inn: '2312256789',
    segment: 'Сервис комбайнов',
    dso: 33,
    overduePct: 0,
    limitMln: 45,
    risk: 'Низкий',
    tip: 'Контрагент надёжный; рассмотреть бонус за досрочное погашение по текущему договору.',
  },
  {
    name: 'ПАО «РЖД Логистика» (филиал)',
    inn: '7708503727',
    segment: 'Ж/д тарифы и вагоны',
    dso: 0,
    overduePct: 0,
    limitMln: 0,
    risk: 'Низкий',
    tip: 'Пик тарифов в июне; заложить в прогноз кэш-флоу +8% к расходам на логистику относительно мая.',
  },
]

export const ADVICE_FEED = [
  {
    title: 'Сгладить июньский кассовый разрыв после отгрузки 42 вагонов',
    body: 'По данным «РосАгроТрейд» и «Омского терминала» 10–14 июня ожидается отток 118 млн ₽ на ж/д и фитосанитарные платежи при задержке оплаты экспортного контракта FOB Новороссийск.',
    tag: 'Приоритет: высокий',
    impactMln: 118,
  },
  {
    title: 'Оптимизировать склад запасов ГСМ перед уборкой',
    body: 'Остатки дизтоплива на конец мая на 12% выше среднего сезона; часть объёма можно реализовать смежному СПК с внутригрупповой скидкой без влияния на внешнюю выручку.',
    tag: 'Оборотный капитал',
    impactMln: 34,
  },
  {
    title: 'Рефинансировать ковенант по чистому долгу/EBITDA',
    body: 'По сценарию 2026 прогнозный коэффициент 2,9× при текущей ставке ЦБ; досрочное погашение транша «РосАгроФинанс» на 90 млн ₽ вернёт запас по ковенанту.',
    tag: 'Долг / ковенанты',
    impactMln: 90,
  },
  {
    title: 'Снизить концентрацию дебиторки на топ-3 экспортёров',
    body: 'Три внешних покупателя дают 41% дебиторки группы; рекомендуем аккредитив или факторинг на 600 млн ₽ лимита.',
    tag: 'Риск контрагентов',
    impactMln: 600,
  },
]

export const PRODUCT_OFFERS = [
  {
    name: 'Овердрафт на расчётный счёт группы',
    note: 'До 385 млн ₽ на мостовой период 45 дней под подтверждённую отгрузку и экспортные контракты.',
    cta: 'Заполнить заявку',
    fitScore: 96,
  },
  {
    name: 'ВКЛ «Уборочная кампания»',
    note: 'Лимит 1,2 млрд ₽ на сезон закупки ГСМ и запчастей с поэтапным траншем.',
    cta: 'Запросить условия',
    fitScore: 91,
  },
  {
    name: 'Расчётно-кассовое обслуживание «Корпоративный плюс»',
    note: 'Пакет для 15 р/с с зональным казначейством и SWIFT-приоритетом.',
    cta: 'Сравнить пакеты',
    fitScore: 88,
  },
  {
    name: 'Валютный аккредитив на закупку семян (импорт)',
    note: 'До 18 млн USD эквивалент под контракты поставщиков ЕС и Турции.',
    cta: 'Отправить запрос',
    fitScore: 84,
  },
]

export const INDUSTRY_SNAPSHOT = {
  headline: 'Зерновой рынок РФ и экспортные коридоры, май 2026',
  wheatExportTax: 'Фиксированный экспортный пошлина на пшеницу — следить за динамикой котировок ICE и Индекса РТС-зерно.',
  rubTon: 'Экспортная цена пшеницы 3 кл. (FOB Новороссийск), ориентир: 218–228 USD/т.',
  stocks: 'Перенос стартов уборки на юге на 4–6 дней из-за прохладной весны — риск сдвига cash-in на июль.',
  regulation: 'Фитосанитарные инспекции усилили выборочный контроль вагонов — заложите +0,8 дня к оборачиваемости дебиторки экспорт.',
  benchmark: 'Медианная EBITDA margin по выборке 24 агрохолдингов РФ (зерно): 11,4% против 10,9% у вашей группы (2025, скоррект.).',
}

/**
 * Агрегированная «карточка счёта 51» по группе (млн ₽ в месяц, 2025).
 * В продукте — из выписок банка; здесь синтетика под сезон уборки и экспорта.
 */
export const CARD51_MONTHLY_2025: {
  month: string
  inflow: number
  outflow: number
  net: number
  avgEndOfDayBalance: number
}[] = [
  { month: 'Янв', inflow: 720, outflow: 680, net: 40, avgEndOfDayBalance: 310 },
  { month: 'Фев', inflow: 640, outflow: 710, net: -70, avgEndOfDayBalance: 265 },
  { month: 'Мар', inflow: 890, outflow: 820, net: 70, avgEndOfDayBalance: 298 },
  { month: 'Апр', inflow: 1120, outflow: 980, net: 140, avgEndOfDayBalance: 352 },
  { month: 'Май', inflow: 980, outflow: 1050, net: -70, avgEndOfDayBalance: 305 },
  { month: 'Июн', inflow: 1340, outflow: 1280, net: 60, avgEndOfDayBalance: 288 },
  { month: 'Июл', inflow: 1580, outflow: 1210, net: 370, avgEndOfDayBalance: 412 },
  { month: 'Авг', inflow: 1420, outflow: 1190, net: 230, avgEndOfDayBalance: 468 },
  { month: 'Сен', inflow: 1510, outflow: 1380, net: 130, avgEndOfDayBalance: 445 },
  { month: 'Окт', inflow: 1180, outflow: 1240, net: -60, avgEndOfDayBalance: 392 },
  { month: 'Ноя', inflow: 920, outflow: 960, net: -40, avgEndOfDayBalance: 361 },
  { month: 'Дек', inflow: 860, outflow: 880, net: -20, avgEndOfDayBalance: 348 },
]

/** Точка для графиков счёта 51 (единый формат под месяц / неделю / день). */
export type Card51Point = {
  label: string
  inflow: number
  outflow: number
  net: number
  avgEndOfDayBalance: number
}

export function card51MonthlyAsPoints(): Card51Point[] {
  return CARD51_MONTHLY_2025.map((m) => ({
    label: m.month,
    inflow: m.inflow,
    outflow: m.outflow,
    net: m.net,
    avgEndOfDayBalance: m.avgEndOfDayBalance,
  }))
}

/** Последние 13 недель (демо): ликвидность и обороты по контуру группы. */
export const CARD51_WEEKS_13: Card51Point[] = [
  { label: 'Н−12', inflow: 108, outflow: 128, net: -20, avgEndOfDayBalance: 298 },
  { label: 'Н−11', inflow: 124, outflow: 119, net: 5, avgEndOfDayBalance: 302 },
  { label: 'Н−10', inflow: 131, outflow: 128, net: 3, avgEndOfDayBalance: 305 },
  { label: 'Н−9', inflow: 142, outflow: 168, net: -26, avgEndOfDayBalance: 278 },
  { label: 'Н−8', inflow: 156, outflow: 148, net: 8, avgEndOfDayBalance: 299 },
  { label: 'Н−7', inflow: 168, outflow: 162, net: 6, avgEndOfDayBalance: 305 },
  { label: 'Н−6', inflow: 174, outflow: 218, net: -44, avgEndOfDayBalance: 248 },
  { label: 'Н−5', inflow: 181, outflow: 176, net: 5, avgEndOfDayBalance: 281 },
  { label: 'Н−4', inflow: 192, outflow: 185, net: 7, avgEndOfDayBalance: 288 },
  { label: 'Н−3', inflow: 248, outflow: 198, net: 50, avgEndOfDayBalance: 318 },
  { label: 'Н−2', inflow: 218, outflow: 248, net: -30, avgEndOfDayBalance: 258 },
  { label: 'Н−1', inflow: 224, outflow: 219, net: 5, avgEndOfDayBalance: 273 },
  { label: 'Тек.', inflow: 236, outflow: 268, net: -32, avgEndOfDayBalance: 248 },
]

/** Июнь 2025 по дням (фрагмент 30 дней, демо). */
export const CARD51_DAYS_JUNE: Card51Point[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1
  const wave = Math.sin((i / 30) * Math.PI * 2) * 18
  const inflow = Math.round(42 + wave + (i % 5) * 3)
  const outflow = Math.round(38 + wave * 0.9 + ((i + 2) % 7) * 4)
  const net = inflow - outflow
  const avgEndOfDayBalance = Math.round(265 + i * 0.6 + wave * 0.4)
  return {
    label: `${day}.06`,
    inflow,
    outflow,
    net,
    avgEndOfDayBalance,
  }
})

function groupRevenue2025Total(): number {
  return GROUP_COMPANIES.reduce((s, c) => s + c.fs['2025'].revenue, 0)
}

function scaleCard51Points(rows: Card51Point[], factor: number): Card51Point[] {
  const f = Math.max(0.05, Math.min(1.15, factor))
  return rows.map((r) => ({
    label: r.label,
    inflow: Math.max(1, Math.round(r.inflow * f)),
    outflow: Math.max(1, Math.round(r.outflow * f)),
    net: Math.round(r.net * f),
    avgEndOfDayBalance: Math.max(10, Math.round(r.avgEndOfDayBalance * f ** 0.85)),
  }))
}

/**
 * Серия для графика 51: консолидация или масштаб по доле выручки 2025 юрлица (демо-аппроксимация р/с).
 */
export function getCard51Series(
  entityId: 'consolidated' | string,
  granularity: 'month' | 'week' | 'day',
): Card51Point[] {
  const base: Card51Point[] =
    granularity === 'month'
      ? card51MonthlyAsPoints()
      : granularity === 'week'
        ? CARD51_WEEKS_13
        : CARD51_DAYS_JUNE

  if (entityId === 'consolidated') return base

  const co = GROUP_COMPANIES.find((c) => c.id === entityId)
  const total = groupRevenue2025Total()
  if (!co || total <= 0) return base
  const share = co.fs['2025'].revenue / total
  /** Потоки по одному р/с сглажены относительно группы (показательный коэффициент). */
  return scaleCard51Points(base, share ** 0.42)
}
