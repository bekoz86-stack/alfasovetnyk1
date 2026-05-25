import { GROUP_COMPANIES, HOLDING } from './rosagroholding'

export type OkvedEntry = {
  code: string
  title: string
}

export const OKVED_CATALOG: Record<string, string> = {
  '01.11': 'Выращивание зерновых (кроме риса), бобовых и семян масличных культур',
  '46.21': 'Торговля оптовая зерном, необработанным табаком, семенами и кормами',
  '52.10': 'Деятельность по складированию и хранению',
  '49.20': 'Деятельность железнодорожного транспорта: грузовые перевозки',
  '70.10': 'Деятельность головных офисов',
  '64.19': 'Прочие виды денежного посредничества',
}

export const SPARK_PRIMARY_OKVED: OkvedEntry = {
  code: HOLDING.mainOkved,
  title: OKVED_CATALOG[HOLDING.mainOkved] ?? HOLDING.activity,
}

function uniqueOkvedCodes(): string[] {
  return [...new Set(GROUP_COMPANIES.map((c) => c.okved))].sort()
}

export const SPARK_SECONDARY_OKVED_OPTIONS: OkvedEntry[] = uniqueOkvedCodes()
  .filter((code) => code !== HOLDING.mainOkved)
  .map((code) => ({ code, title: OKVED_CATALOG[code] ?? code }))

/** Коды, встречающиеся у ≥2 юрлиц — предвыбор дополнительных ОКВЭД в онбординге. */
export function defaultSecondaryOkvedCodes(): string[] {
  const counts = new Map<string, number>()
  for (const c of GROUP_COMPANIES) {
    if (c.okved === HOLDING.mainOkved) continue
    counts.set(c.okved, (counts.get(c.okved) ?? 0) + 1)
  }
  return [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .map(([code]) => code)
}

export function okvedLabel(code: string): string {
  const title = OKVED_CATALOG[code]
  return title ? `${code} — ${title}` : code
}

const onboardingActivityBase = new Set([
  SPARK_PRIMARY_OKVED.code,
  ...SPARK_SECONDARY_OKVED_OPTIONS.map((o) => o.code),
])

/** Варианты вида деятельности в онбординге (выпадающий список). */
export const ONBOARDING_ACTIVITY_OPTIONS: OkvedEntry[] = [
  SPARK_PRIMARY_OKVED,
  ...SPARK_SECONDARY_OKVED_OPTIONS,
  ...Object.entries(OKVED_CATALOG)
    .filter(([code]) => !onboardingActivityBase.has(code))
    .map(([code, title]) => ({ code, title })),
]

