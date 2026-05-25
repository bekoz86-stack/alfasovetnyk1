import { GROUP_COMPANIES, HOLDING } from '../data/rosagroholding'
import { SPARK_PRIMARY_OKVED, defaultSecondaryOkvedCodes } from '../data/okvedCatalog'

export type DemoOnboardingStored = {
  v: 2
  companyIds: string[]
  primaryOkved: string
  secondaryOkved: string[]
  activityLabel: string
  completedAt: string
}

export function createDemoOnboardingStored(): DemoOnboardingStored {
  return {
    v: 2,
    companyIds: GROUP_COMPANIES.map((c) => c.id),
    primaryOkved: HOLDING.mainOkved,
    secondaryOkved: defaultSecondaryOkvedCodes(),
    activityLabel: SPARK_PRIMARY_OKVED.title,
    completedAt: new Date().toISOString(),
  }
}
