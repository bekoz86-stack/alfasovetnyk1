/** Форматирование целых рублей с пробелами разрядов (для UI). */
export function formatRub(amount: number, fractionDigits = 0): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount)
}

/** Млн руб. → «10,18 млрд ₽» или «1 245 млн ₽» */
export function formatMlnRub(mln: number): string {
  if (Math.abs(mln) >= 1000) {
    const bln = mln / 1000
    return `${bln.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} млрд ₽`
  }
  return `${formatRub(mln, 1)} млн ₽`
}
