export type AssistantSection =
  | 'home'
  | 'finance'
  | 'counterparties'
  | 'contracts'
  | 'ideas'
  | 'club'
  | 'settings'

export function assistantSectionFromPath(pathname: string): AssistantSection {
  if (
    pathname.startsWith('/advice') ||
    pathname.startsWith('/solutions') ||
    pathname.startsWith('/products') ||
    pathname.startsWith('/finance') ||
    pathname.startsWith('/cashflow') ||
    pathname.startsWith('/charts')
  )
    return 'finance'
  if (pathname.startsWith('/counterparties')) return 'counterparties'
  if (pathname.startsWith('/contracts')) return 'contracts'
  if (pathname.startsWith('/ideas') || pathname.startsWith('/industry')) return 'ideas'
  if (pathname.startsWith('/club')) return 'club'
  if (pathname.startsWith('/settings')) return 'settings'
  return 'home'
}
