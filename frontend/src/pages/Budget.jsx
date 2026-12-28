import DashboardLayout from '../Components/layout/DashboardLayout'
import { useFinance } from '../context/FinanceContext'

const CATEGORIES = [
  { name: 'Food & Dining', budget: 10000, fallbackSpent: 8500 },
  { name: 'Transport', budget: 5000, fallbackSpent: 4200 },
  { name: 'Shopping', budget: 8000, fallbackSpent: 7600 },
  { name: 'Entertainment', budget: 4000, fallbackSpent: 4500 },
  { name: 'Housing', budget: 20000, fallbackSpent: 15000 },
]

const STATUS_STYLES = {
  Safe: { text: 'text-green-500', bar: 'bg-green-500' },
  Warning: { text: 'text-yellow-600', bar: 'bg-yellow-500' },
  Exceeded: { text: 'text-red-500', bar: 'bg-red-500' },
}

const INCOME_BUDGET_RATIO = 0.8

const normalize = (value) => String(value ?? '').trim().toLowerCase()

const getStatus = (spent, budget) => {
  if (spent > budget) return 'Exceeded'
  if (budget > 0 && spent / budget >= 0.85) return 'Warning'
  return 'Safe'
}

const getProgress = (spent, budget) => {
  if (budget > 0) return Math.min((spent / budget) * 100, 100)
  return spent > 0 ? 100 : 0
}

function SummaryCard({ label, value, valueClass, formatINR }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 transition hover:border-gray-200 hover:shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`mt-3 text-2xl font-bold ${valueClass}`}>
        {formatINR(value)}
      </p>
    </div>
  )
}

function CategoryRow({ name, spent, budget, formatINR }) {
  const status = getStatus(spent, budget)
  const styles = STATUS_STYLES[status]

  return (
    <div className="rounded-xl border border-gray-50 p-5 transition hover:border-gray-200 hover:shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">{name}</h3>
          <p className="mt-1 text-sm text-gray-500">
            {formatINR(spent)} spent out of {formatINR(budget)}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-gray-500">
            Remaining: {formatINR(budget - spent)}
          </span>
          <span className={`font-medium ${styles.text}`}>{status}</span>
        </div>
      </div>

      <div className="mt-4 w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${styles.bar}`}
          style={{ width: `${getProgress(spent, budget)}%` }}
        />
      </div>
    </div>
  )
}

function Budgets({
  incomeTransactions: propIncomes,
  expenseTransactions: propExpenses,
  totalIncome: propTotalIncome,
  totalExpense: propTotalExpense,
  categoryBudgets,
}) {
  const finance = useFinance()
  const { formatINR, toAmount, resolveCategory } = finance

  const expenses =
    Array.isArray(propExpenses) && propExpenses.length > 0
      ? propExpenses.filter(Boolean)
      : finance.expenseTransactions

  const incomes =
    Array.isArray(propIncomes) && propIncomes.length > 0
      ? propIncomes.filter(Boolean)
      : finance.incomeTransactions

  const sumAmounts = (list) =>
    list.reduce((total, tx) => total + toAmount(tx.amount), 0)

  const getBudgetMap = (budgets) => {
    const entries = Array.isArray(budgets)
      ? budgets
          .filter(Boolean)
          .map((item) => [
            item.category ?? item.categoryName ?? item.name,
            item.budget ?? item.limit ?? item.amount,
          ])
      : Object.entries(budgets ?? {})

    return new Map(
      entries.map(([name, amount]) => [
        normalize(resolveCategory(name)),
        toAmount(amount),
      ])
    )
  }

  const budgetMap = getBudgetMap(categoryBudgets)

  const categories = CATEGORIES.map(({ name, budget, fallbackSpent }) => {
    const matches = expenses.filter(
      (tx) =>
        normalize(
          resolveCategory(tx.category ?? tx.categoryName ?? tx.source)
        ) === normalize(name)
    )

    return {
      name,
      budget: budgetMap.get(normalize(name)) ?? budget,
      spent: expenses.length > 0 ? sumAmounts(matches) : fallbackSpent,
    }
  })

  const sumCategories = (field) =>
    categories.reduce((total, category) => total + category[field], 0)

  const income = toAmount(
    propTotalIncome ?? (incomes.length > 0 ? sumAmounts(incomes) : finance.totalIncome)
  )
  const useIncomeBudget = budgetMap.size === 0 && income > 0

  const monthlyBudget = useIncomeBudget
    ? Math.round((income * INCOME_BUDGET_RATIO) / 500) * 500
    : sumCategories('budget')

  const totalUsed = toAmount(
    propTotalExpense ??
      (expenses.length > 0 ? sumAmounts(expenses) : sumCategories('spent'))
  )

  const remaining = monthlyBudget - totalUsed

  return (
    <DashboardLayout title="Budgets">
      <div className="w-full space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <SummaryCard
            label="Total Monthly Budget"
            value={monthlyBudget}
            valueClass="text-gray-900"
            formatINR={formatINR}
          />
          <SummaryCard
            label="Total Used"
            value={totalUsed}
            valueClass="text-red-500"
            formatINR={formatINR}
          />
          <SummaryCard
            label="Remaining Budget"
            value={remaining}
            valueClass={remaining < 0 ? 'text-red-500' : 'text-green-500'}
            formatINR={formatINR}
          />
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6">
          <h2 className="mb-6 text-lg font-semibold text-gray-900">
            Category Budget Planner
          </h2>

          <div className="space-y-6">
            {categories.map((category) => (
              <CategoryRow
                key={category.name}
                {...category}
                formatINR={formatINR}
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Budgets
