import { useCallback, useEffect, useState } from 'react'
import { GROUP_COMPANIES } from '../../data/rosagroholding'
import type { GroupCompany } from '../../data/rosagroholding'

const LS_KEY = 'alfa-sovetnik-charts-prefs'

export type Granularity51 = 'month' | 'week' | 'day'

export type ChartsPreferences = {
  /** РСБУ: консолидация или id юрлица из GROUP_COMPANIES */
  entityId: 'consolidated' | string
  granularity51: Granularity51
  /** Зафиксировано по требованию: комбо 13 недель + 12 месяцев */
  horizonMode: 'combo'
}

const defaultPrefs: ChartsPreferences = {
  entityId: 'consolidated',
  granularity51: 'month',
  horizonMode: 'combo',
}

function readPrefsFromStorage(): ChartsPreferences {
  if (typeof window === 'undefined') return defaultPrefs
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return defaultPrefs
    const p = JSON.parse(raw) as Partial<ChartsPreferences>
    const ids = new Set(GROUP_COMPANIES.map((c: GroupCompany) => c.id))
    let entityId: ChartsPreferences['entityId'] = 'consolidated'
    if (p.entityId === 'consolidated') entityId = 'consolidated'
    else if (typeof p.entityId === 'string' && ids.has(p.entityId)) entityId = p.entityId

    const granularity51 =
      p.granularity51 === 'month' || p.granularity51 === 'week' || p.granularity51 === 'day'
        ? p.granularity51
        : defaultPrefs.granularity51

    return { entityId, granularity51, horizonMode: 'combo' }
  } catch {
    return defaultPrefs
  }
}

export function useChartsPreferences() {
  const [prefs, setPrefs] = useState<ChartsPreferences>(readPrefsFromStorage)

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(prefs))
  }, [prefs])

  const setEntityId = useCallback((entityId: ChartsPreferences['entityId']) => {
    setPrefs((prev) => ({ ...prev, entityId }))
  }, [])

  const setGranularity51 = useCallback((granularity51: Granularity51) => {
    setPrefs((prev) => ({ ...prev, granularity51 }))
  }, [])

  const resetPrefs = useCallback(() => {
    setPrefs(defaultPrefs)
  }, [])

  return { prefs, setEntityId, setGranularity51, resetPrefs }
}
