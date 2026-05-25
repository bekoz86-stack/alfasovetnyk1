import { GROUP_COMPANIES } from './rosagroholding'
import { TOP_BUYERS, TOP_SUPPLIERS } from './counterpartiesPane'

export type ClubEntity = {
  id: string
  name: string
  inn: string
  segment: string
  trustScore: number
  reviewsCount: number
}

export const CLUB_ENTITIES: ClubEntity[] = [
  ...GROUP_COMPANIES.slice(0, 5).map((c) => ({
    id: c.id,
    name: c.name,
    inn: c.inn,
    segment: 'Группа',
    trustScore: 92,
    reviewsCount: 3,
  })),
  ...TOP_BUYERS.map((b) => ({
    id: `buyer-${b.inn}`,
    name: b.name,
    inn: b.inn,
    segment: b.segment,
    trustScore: b.risk === 'low' ? 88 : b.risk === 'medium' ? 72 : 55,
    reviewsCount: 12,
  })),
  ...TOP_SUPPLIERS.slice(0, 3).map((s) => ({
    id: `sup-${s.inn}`,
    name: s.name,
    inn: s.inn,
    segment: s.segment,
    trustScore: s.risk === 'low' ? 85 : 68,
    reviewsCount: 7,
  })),
]
