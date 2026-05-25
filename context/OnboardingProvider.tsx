import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { HOLDING } from '../data/rosagroholding'
import {
  SPARK_PRIMARY_OKVED,
  defaultSecondaryOkvedCodes,
} from '../data/okvedCatalog'
import { createDemoOnboardingStored } from '../lib/demoOnboarding'
import { isDemoMode } from '../lib/demoMode'
import { OnboardingContext, type OnboardingContextValue, type OnboardingPayload } from './onboardingContext'

const STORAGE_KEY = 'alfa-sovetnik-group-onboarding-v3'

type StoredV2 = {
  v: 2
  companyIds: string[]
  primaryOkved: string
  secondaryOkved: string[]
  activityLabel: string
  completedAt: string
}

type StoredV1 = {
  v: 1
  companyIds: string[]
  completedAt: string
}

function readStored(): StoredV2 | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredV2 | StoredV1
    if (parsed?.v === 2 && Array.isArray(parsed.companyIds)) return parsed
    if (parsed?.v === 1 && Array.isArray(parsed.companyIds)) {
      return {
        v: 2,
        companyIds: parsed.companyIds,
        primaryOkved: HOLDING.mainOkved,
        secondaryOkved: defaultSecondaryOkvedCodes(),
        activityLabel: SPARK_PRIMARY_OKVED.title,
        completedAt: parsed.completedAt,
      }
    }
    return null
  } catch {
    return null
  }
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<StoredV2 | null>(() => {
    if (typeof window === 'undefined') return null
    if (isDemoMode()) return createDemoOnboardingStored()
    return readStored()
  })

  const completeOnboarding = useCallback((payload: OnboardingPayload) => {
    const next: StoredV2 = {
      v: 2,
      companyIds: payload.companyIds,
      primaryOkved: payload.primaryOkved,
      secondaryOkved: payload.secondaryOkved,
      activityLabel: payload.activityLabel,
      completedAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setStored(next)
  }, [])

  const updateActivity = useCallback((primaryOkved: string, secondaryOkved: string[]) => {
    setStored((prev) => {
      if (!prev) return prev
      const next: StoredV2 = { ...prev, primaryOkved, secondaryOkved }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const resetOnboarding = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setStored(null)
  }, [])

  const value = useMemo<OnboardingContextValue>(
    () => ({
      complete: Boolean(stored),
      selectedCompanyIds: stored?.companyIds ?? [],
      primaryOkved: stored?.primaryOkved ?? HOLDING.mainOkved,
      secondaryOkved: stored?.secondaryOkved ?? defaultSecondaryOkvedCodes(),
      activityLabel: stored?.activityLabel ?? SPARK_PRIMARY_OKVED.title,
      completeOnboarding,
      updateActivity,
      resetOnboarding,
    }),
    [stored, completeOnboarding, updateActivity, resetOnboarding],
  )

  return (
    <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
  )
}
