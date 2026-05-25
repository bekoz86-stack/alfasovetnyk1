/** Параметры демо-заявки на кредит / продукт банка. */
export type CreditApplyConfig = {
  productLabel: string
  amountMln: number
  termMonths?: number
  purpose: string
  /** Для аккредитива: сумма в валюте */
  amountNote?: string
}
