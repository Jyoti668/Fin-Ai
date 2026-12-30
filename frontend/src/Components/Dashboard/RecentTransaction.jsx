import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useFinance } from '../../context/FinanceContext'

const MONTHS = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun',
  'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
]

const parseSortTime = (tx) => {
  if (tx.createdAt) {
    const t = Date.parse(tx.createdAt)
    if (!Number.isNaN(t)) return t
  }
  const text = String(tx.date ?? '').trim()
  const named = text.match(/^(\d{1,2})[\s-]+([a-z]{3})[a-z]*\.?(?:[\s,-]+(\d{4}))?$/i)
  if (named) {
    const monthIdx = MONTHS.indexOf(named[2].toLowerCase())
    if (monthIdx >= 0) {
      return new Date(
        Number(named[3] ?? new Date().getFullYear()),
        monthIdx,
        Number(named[1])
      ).getTime()
    }
  }
  const parsed = Date.parse(text)
  return Number.isNaN(parsed) ? 0 : parsed
}

function RecentTransaction() {
  const {
    incomeTransactions,
    expenseTransactions,
    formatINR,
    toAmount,
    resolveCategory,
  } = useFinance()

  const transactions = useMemo(() => {
    const combined = [
      ...incomeTransactions.map((tx) => ({
        id: `inc-${tx.id}`,
        title: tx.source || 'Income',
        category: 'Income',
        amount: toAmount(tx.amount),
        isIncome: true,
        date: tx.date || 'Today',
        sortTime: parseSortTime(tx),
        rawId: Number(tx.id) || 0,
      })),
      ...expenseTransactions.map((tx) => ({
        id: `exp-${tx.id}`,
        title: tx.source || tx.category || 'Expense',
        category: resolveCategory(tx.category ?? tx.categoryName ?? tx.source),
        amount: toAmount(tx.amount),
        isIncome: false,
        date: tx.date || 'Today',
        sortTime: parseSortTime(tx),
        rawId: Number(tx.id) || 0,
      })),
    ]

    return combined
      .sort((a, b) => b.sortTime - a.sortTime || b.rawId - a.rawId)
      .slice(0, 5)
  }, [incomeTransactions, expenseTransactions, toAmount, resolveCategory])

  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Recent Transactions
        </h3>
        <Link
          to="/expenses"
          className="text-xs font-semibold text-[#5b3df5] dark:text-indigo-400 hover:underline"
        >
          View All
        </Link>
      </div>

      {/* Transaction List */}
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {transactions.map((tx) => (
          <div key={tx.id} className="py-3 flex items-center justify-between">
            {/* Title & Category */}
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{tx.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{tx.category}</p>
            </div>

            {/* Signed Amount & Date */}
            <div className="text-right">
              <p
                className={`text-sm font-semibold ${
                  tx.isIncome
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {tx.isIncome ? `+ ${formatINR(tx.amount)}` : `- ${formatINR(tx.amount)}`}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{tx.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentTransaction
