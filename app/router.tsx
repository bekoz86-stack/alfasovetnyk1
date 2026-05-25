import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppShell from '../layout/AppShell'
import { HomePage } from '../pages/HomePage'
import { FinancialSolutionsPage } from '../pages/FinancialSolutionsPage'
import { FinanceHubPage } from '../pages/FinanceHubPage'
import { CounterpartiesPage } from '../pages/CounterpartiesPage'
import { IdeasPage } from '../pages/IdeasPage'
import { SettingsPage } from '../pages/SettingsPage'
import { ContractsPage } from '../pages/ContractsPage'
import { ClubPage } from '../pages/ClubPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'advice', element: <Navigate to="/finance" replace /> },
      { path: 'solutions', element: <FinancialSolutionsPage /> },
      { path: 'products', element: <Navigate to="/finance" replace /> },
      { path: 'finance', element: <FinanceHubPage /> },
      { path: 'cashflow', element: <Navigate to="/finance" replace /> },
      { path: 'charts', element: <Navigate to="/finance" replace /> },
      { path: 'counterparties', element: <CounterpartiesPage /> },
      { path: 'contracts', element: <ContractsPage /> },
      { path: 'ideas', element: <IdeasPage /> },
      { path: 'industry', element: <Navigate to="/ideas" replace /> },
      { path: 'club', element: <ClubPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])
