import { createContext } from 'react'

export type OnboardingPayload = {
  companyIds: string[]
  primaryOkved: string
  secondaryOkved: string[]
  activityLabel: string
}

export type OnboardingContextValue = {
  complete: boolean
  selectedCompanyIds: string[]
  primaryOkved: string
  secondaryOkved: string[]
  activityLabel: string
  completeOnboarding: (payload: OnboardingPayload) => void
  updateActivity: (primaryOkved: string, secondaryOkved: string[]) => void
  resetOnboarding: () => void
}

export const OnboardingContext = createContext<OnboardingContextValue | null>(null)
