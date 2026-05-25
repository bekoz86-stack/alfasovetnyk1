/** Режим автотура для записи промо-видео (?demo=1 или ?tour=1). */
export function isDemoMode(): boolean {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  return params.has('demo') || params.has('tour')
}
