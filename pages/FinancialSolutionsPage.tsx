import { Navigate } from 'react-router-dom'

/** Редирект: контент перенесён в «Центр управления финансами». */
export function FinancialSolutionsPage() {
  return <Navigate to="/finance" replace />
}
