import DashboardLayout from '../Components/layout/DashboardLayout'
import { useFinance } from '../context/FinanceContext'

const CARD_CLASS =
  'bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6'
const HOVER_CLASS =
  'transition hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm'

const downloadTextFile = (fileName, content) => {
  const blob = new Blob([`\uFEFF${content}`], {
    type: 'text/plain;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

function SummaryItem({ label, value, valueClass }) {
  return (
    <div className={`rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 ${HOVER_CLASS}`}>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className={`mt-3 text-2xl font-bold break-words ${valueClass}`}>
        {value}
      </p>
    </div>
  )
}

function Observation({ title, description }) {
  return (
    <div className={`rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 ${HOVER_CLASS}`}>
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </div>
  )
}

function Reports({
  incomeTransactions: propIncomes,
  expenseTransactions: propExpenses,
  totalIncome: propTotalIncome,
  totalExpense: propTotalExpense,
}) {
  const finance = useFinance()
  const { formatINR, toAmount, resolveCategory, categoryBudgets } = finance

  const incomes =
    Array.isArray(propIncomes) && propIncomes.length > 0
      ? propIncomes.filter(Boolean)
      : finance.incomeTransactions
  const expenses =
    Array.isArray(propExpenses) && propExpenses.length > 0
      ? propExpenses.filter(Boolean)
      : finance.expenseTransactions

  const sumAmounts = (list) =>
    list.reduce((total, tx) => total + toAmount(tx.amount), 0)

  const income = toAmount(
    propTotalIncome ?? (incomes.length > 0 ? sumAmounts(incomes) : finance.totalIncome)
  )
  const expense = toAmount(
    propTotalExpense ?? (expenses.length > 0 ? sumAmounts(expenses) : finance.totalExpense)
  )

  const netSavings = income - expense
  const savingsRate =
    income > 0 ? `${((netSavings / income) * 100).toFixed(1)}%` : '0.0%'

  const categoryTotals = expenses.reduce((totals, tx) => {
    const category = resolveCategory(tx.category ?? tx.categoryName ?? tx.source)
    return totals.set(
      category,
      (totals.get(category) ?? 0) + toAmount(tx.amount)
    )
  }, new Map())

  const [topCategory, topAmount] = [...categoryTotals].reduce(
    (highest, entry) => (entry[1] > highest[1] ? entry : highest),
    ['', 0]
  )

  const exceeded = Object.entries(categoryBudgets)
    .map(([name, budget]) => ({
      name,
      excess: (categoryTotals.get(name) ?? 0) - budget,
    }))
    .filter(({ excess }) => excess > 0)

  const foodAmount = categoryTotals.get('Food & Dining') ?? 0
  const foodInsight =
    expense > 0 && foodAmount > 0
      ? `Food & Dining makes up ${((foodAmount / expense) * 100).toFixed(1)}% of your total expenses`
      : `Your total expenses are ${formatINR(expense)}`

  const topHighlight = topCategory
    ? `Highest spending category: ${topCategory} (${formatINR(topAmount)})`
    : 'No category spending recorded yet'
  const topObservation = topCategory
    ? `${topCategory} remained your highest spending area this month with ${formatINR(topAmount)} total usage.`
    : 'Add expenses to see your highest spending category.'

  const budgetHighlights = exceeded.map(
    ({ name, excess }) => `${name} budget exceeded by ${formatINR(excess)}`
  )
  const budgetObservation =
    exceeded.length > 0
      ? `${exceeded.map(({ name }) => name).join(', ')} exceeded the planned budget. Consider reducing spending here.`
      : 'Great job! No category has exceeded its planned budget.'

  const getSavingsMessage = () => {
    if (income <= 0) return 'Add your income to start tracking your savings rate'
    if (netSavings < 0) {
      return `Your expenses exceeded your income by ${formatINR(-netSavings)}`
    }
    return `You successfully saved ${savingsRate} of your total income`
  }

  const getSavingsSummary = () => {
    if (income <= 0) return 'Savings rate will appear once income is recorded.'
    if (netSavings < 0) {
      return `Your savings rate is ${savingsRate}. Reduce expenses to get back within your income.`
    }
    return `Your current savings rate is ${savingsRate}, with ${formatINR(netSavings)} saved from your income.`
  }

  const highlights = [
    topHighlight,
    foodInsight,
    ...budgetHighlights,
    getSavingsMessage(),
  ]

  const summary = [
    {
      label: 'Total Income',
      value: formatINR(income),
      valueClass: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Total Expenses',
      value: formatINR(expense),
      valueClass: 'text-rose-600 dark:text-rose-400',
    },
    {
      label: 'Net Savings',
      value: formatINR(netSavings),
      valueClass: 'text-indigo-600 dark:text-indigo-400',
    },
    {
      label: 'Savings Percentage',
      value: savingsRate,
      valueClass: 'text-[#5b3df5] dark:text-indigo-400',
    },
  ]

  const handleDownload = () => {
    const report = [
      'Monthly Financial Report',
      '',
      ...summary.map(({ label, value }) => `${label}: ${value}`),
      '',
      'Category Spending',
      ...[...categoryTotals].map(
        ([name, amount]) => `${name}: ${formatINR(amount)}`
      ),
      '',
      'Highlights',
      ...highlights.map((highlight) => `- ${highlight}`),
    ].join('\n')

    downloadTextFile('financial-report.txt', report)
  }

  return (
    <DashboardLayout title="Reports">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        <div className="min-w-0 lg:col-span-8 space-y-6">
          <section className={CARD_CLASS}>
            <h2 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Monthly Financial Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {summary.map((item) => (
                <SummaryItem key={item.label} {...item} />
              ))}
            </div>
          </section>

          <section className={CARD_CLASS}>
            <h2 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Monthly Observations
            </h2>
            <div className="space-y-4">
              <Observation
                title="Highest Expense Category"
                description={topObservation}
              />
              <Observation
                title="Improved Savings Rate"
                description={getSavingsSummary()}
              />
              <Observation
                title="Budget Warning"
                description={budgetObservation}
              />
            </div>
          </section>
        </div>

        <div className="min-w-0 lg:col-span-4">
          <section className={`h-full ${CARD_CLASS}`}>
            <h2 className="mb-6 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Report Highlights
            </h2>

            <ul className="space-y-4">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/70 p-4 sm:p-5 text-sm text-slate-600 dark:text-slate-300 ${HOVER_CLASS}`}
                >
                  {highlight}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={handleDownload}
              className="mt-6 w-full py-3 bg-[#5b3df5] hover:bg-[#4c30d9] active:bg-[#4329c4] hover:shadow-sm text-white font-semibold rounded-xl transition cursor-pointer"
            >
              Download Full Report
            </button>
          </section>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Reports
