/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const INCOME_STORAGE_KEY = 'incomeTransactions'
const EXPENSE_STORAGE_KEY = 'expenseTransactions'
const PROFILE_STORAGE_KEY = 'userProfile'
const INCOME_FALLBACK_KEYS = [INCOME_STORAGE_KEY, 'incomes']
const EXPENSE_FALLBACK_KEYS = [EXPENSE_STORAGE_KEY, 'expenses']

const DEFAULT_PROFILE = {
  fullName: 'Jyoti Dhayal',
  email: 'jyoti@example.com',
  incomeGoal: '85000',
  savingsTarget: '40000',
}

export const CATEGORY_ALIASES = {
  groceries: 'Food & Dining',
  'food & dining': 'Food & Dining',
  petrol: 'Transport',
  transport: 'Transport',
  rent: 'Housing',
  housing: 'Housing',
  'bills & utilities': 'Housing',
  shopping: 'Shopping',
  entertainment: 'Entertainment',
}

export const CATEGORY_BUDGETS = {
  'Food & Dining': 10000,
  Transport: 5000,
  Shopping: 8000,
  Entertainment: 4000,
  Housing: 20000,
}

const DEFAULT_INCOMES = [
  {
    id: 1,
    source: 'Salary',
    amount: 50000,
    date: '01 Dec 2026',
    paymentMethod: 'Bank Transfer',
    notes: 'Monthly company salary',
  },
  {
    id: 2,
    source: 'Freelancing',
    amount: 18000,
    date: '10 Dec 2026',
    paymentMethod: 'UPI',
    notes: 'Client web redesign project',
  },
  {
    id: 3,
    source: 'Business',
    amount: 12000,
    date: '18 Dec 2026',
    paymentMethod: 'Bank Transfer',
    notes: 'Consulting retainer fee',
  },
  {
    id: 4,
    source: 'Affiliate Income',
    amount: 5000,
    date: '24 Dec 2026',
    paymentMethod: 'UPI',
    notes: 'SaaS referral commission',
  },
]

const DEFAULT_EXPENSES = [
  {
    id: 101,
    source: 'Rent',
    category: 'Housing',
    amount: 15000,
    date: '02 Dec 2026',
    paymentMethod: 'Bank Transfer',
    notes: 'Apartment rent payment',
  },
  {
    id: 102,
    source: 'Groceries',
    category: 'Food & Dining',
    amount: 8500,
    date: '06 Dec 2026',
    paymentMethod: 'UPI',
    notes: 'Monthly household groceries',
  },
  {
    id: 103,
    source: 'Shopping',
    category: 'Shopping',
    amount: 7600,
    date: '12 Dec 2026',
    paymentMethod: 'Credit Card',
    notes: 'Apparel and home essentials',
  },
  {
    id: 104,
    source: 'Entertainment',
    category: 'Entertainment',
    amount: 4500,
    date: '16 Dec 2026',
    paymentMethod: 'UPI',
    notes: 'Streaming subscriptions and weekend outing',
  },
  {
    id: 105,
    source: 'Petrol',
    category: 'Transport',
    amount: 4200,
    date: '20 Dec 2026',
    paymentMethod: 'UPI',
    notes: 'Fuel expenses',
  },
  {
    id: 106,
    source: 'Bills & Utilities',
    category: 'Housing',
    amount: 2850,
    date: '25 Dec 2026',
    paymentMethod: 'Bank Transfer',
    notes: 'Electricity and internet bill',
  },
]

const numberFormatter = new Intl.NumberFormat('en-IN')

export const formatINR = (value) => {
  const rounded = Math.round(Number(value) || 0)
  const sign = rounded < 0 ? '-' : ''
  return `${sign}₹${numberFormatter.format(Math.abs(rounded))}`
}

export const toAmount = (value) => {
  const amount = Number(String(value ?? '').replace(/[₹,\s]/g, ''))
  return Number.isFinite(amount) ? Math.abs(amount) : 0
}

export const resolveCategory = (rawCategory) => {
  const trimmed = String(rawCategory ?? '').trim()
  if (!trimmed) return 'Other'
  const key = trimmed.toLowerCase()
  return CATEGORY_ALIASES[key] ?? trimmed
}

export const formatDateDisplay = (dateString) => {
  if (!dateString) return 'Today'
  const parsed = new Date(dateString)
  if (Number.isNaN(parsed.getTime())) return String(dateString)
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const readStoredList = (keys) => {
  for (const key of keys) {
    try {
      const raw = localStorage.getItem(key)
      if (!raw) continue
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.filter(Boolean)
      }
    } catch {
      // Ignore malformed JSON in localStorage
    }
  }
  return null
}

const loadInitialTransactions = (propList, fallbackKeys, seedData) => {
  if (Array.isArray(propList) && propList.length > 0) {
    return propList.filter(Boolean)
  }
  const stored = readStoredList(fallbackKeys)
  return stored ?? seedData
}

const loadInitialProfile = () => {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!raw) return DEFAULT_PROFILE
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PROFILE
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      fullName: String(parsed.fullName ?? '').trim() || DEFAULT_PROFILE.fullName,
    }
  } catch {
    return DEFAULT_PROFILE
  }
}

const FinanceContext = createContext(null)

export function FinanceProvider({
  children,
  initialIncomeTransactions,
  initialExpenseTransactions,
}) {
  const [incomeTransactions, setIncomeTransactions] = useState(() =>
    loadInitialTransactions(
      initialIncomeTransactions,
      INCOME_FALLBACK_KEYS,
      DEFAULT_INCOMES
    )
  )

  const [expenseTransactions, setExpenseTransactions] = useState(() =>
    loadInitialTransactions(
      initialExpenseTransactions,
      EXPENSE_FALLBACK_KEYS,
      DEFAULT_EXPENSES
    )
  )

  const [userProfile, setUserProfile] = useState(loadInitialProfile)

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(userProfile))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [userProfile])

  const updateProfile = (updates) => {
    setUserProfile((prev) => ({
      ...prev,
      ...updates,
      fullName:
        String(updates.fullName ?? prev.fullName ?? '').trim() ||
        DEFAULT_PROFILE.fullName,
    }))
  }

  useEffect(() => {
    try {
      localStorage.setItem(
        INCOME_STORAGE_KEY,
        JSON.stringify(incomeTransactions)
      )
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [incomeTransactions])

  useEffect(() => {
    try {
      localStorage.setItem(
        EXPENSE_STORAGE_KEY,
        JSON.stringify(expenseTransactions)
      )
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [expenseTransactions])

  const addIncome = (entry) => {
    const newIncome = {
      id: entry.id ?? Date.now(),
      source: entry.source || 'Other',
      amount: toAmount(entry.amount),
      date: formatDateDisplay(entry.date),
      paymentMethod: entry.paymentMethod || 'Bank Transfer',
      notes: entry.notes || '',
      createdAt: entry.createdAt ?? new Date().toISOString(),
    }
    setIncomeTransactions((prev) => [newIncome, ...prev])
    return newIncome
  }

  const addExpense = (entry) => {
    const rawSource = entry.source || entry.category || 'Other'
    const newExpense = {
      id: entry.id ?? Date.now(),
      source: rawSource,
      category: resolveCategory(entry.category ?? rawSource),
      amount: toAmount(entry.amount),
      date: formatDateDisplay(entry.date),
      paymentMethod: entry.paymentMethod || 'Bank Transfer',
      notes: entry.notes || '',
      createdAt: entry.createdAt ?? new Date().toISOString(),
    }
    setExpenseTransactions((prev) => [newExpense, ...prev])
    return newExpense
  }

  const totalIncome = useMemo(
    () =>
      incomeTransactions.reduce((sum, tx) => sum + toAmount(tx.amount), 0),
    [incomeTransactions]
  )

  const totalExpense = useMemo(
    () =>
      expenseTransactions.reduce((sum, tx) => sum + toAmount(tx.amount), 0),
    [expenseTransactions]
  )

  const netSavings = totalIncome - totalExpense

  const savingsPercentage = useMemo(() => {
    if (totalIncome <= 0) return 0
    return Number(((netSavings / totalIncome) * 100).toFixed(1))
  }, [netSavings, totalIncome])

  const value = useMemo(
    () => ({
      incomeTransactions,
      expenseTransactions,
      addIncome,
      addExpense,
      totalIncome,
      totalExpense,
      netSavings,
      savingsPercentage,
      formatINR,
      toAmount,
      resolveCategory,
      categoryAliases: CATEGORY_ALIASES,
      categoryBudgets: CATEGORY_BUDGETS,
      userProfile,
      updateProfile,
    }),
    [
      incomeTransactions,
      expenseTransactions,
      totalIncome,
      totalExpense,
      netSavings,
      savingsPercentage,
      userProfile,
    ]
  )

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  )
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider')
  }
  return context
}
