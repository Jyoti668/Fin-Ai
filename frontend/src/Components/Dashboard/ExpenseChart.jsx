import React, { useMemo } from 'react'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import { useFinance } from '../../context/FinanceContext'

const CATEGORY_COLORS = {
  Housing: '#5b3df5',
  'Food & Dining': '#3b82f6',
  Transport: '#10b981',
  Shopping: '#f59e0b',
  Entertainment: '#8b5cf6',
}

const FALLBACK_COLORS = ['#5b3df5', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']

// Fallback SVG Donut in case Recharts encounters sizing or SSR issues
function SvgDonutFallback({ data, total }) {
  const circumference = 2 * Math.PI * 55
  const safeTotal = total > 0 ? total : 1

  const segments = data.reduce(
    (acc, item) => {
      const strokeLength = (item.value / safeTotal) * circumference
      const nextOffset = acc.offset + strokeLength
      acc.items.push({
        ...item,
        strokeDasharray: `${strokeLength} ${circumference - strokeLength}`,
        strokeDashoffset: -acc.offset,
      })
      acc.offset = nextOffset
      return acc
    },
    { offset: 0, items: [] }
  ).items

  return (
    <svg className="w-48 h-48 -rotate-90 transform" viewBox="0 0 160 160">
      {segments.map((item) => (
        <circle
          key={item.name}
          cx="80"
          cy="80"
          r="55"
          fill="transparent"
          stroke={item.color}
          strokeWidth="18"
          strokeDasharray={item.strokeDasharray}
          strokeDashoffset={item.strokeDashoffset}
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

class ChartErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.warn('Recharts render warning, using fallback SVG chart:', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function ExpenseChart() {
  const { expenseTransactions, totalExpense, resolveCategory, toAmount, formatINR } =
    useFinance()

  const data = useMemo(() => {
    const totals = new Map()
    expenseTransactions.forEach((tx) => {
      const category = resolveCategory(tx.category ?? tx.categoryName ?? tx.source)
      totals.set(category, (totals.get(category) ?? 0) + toAmount(tx.amount))
    })

    return [...totals.entries()]
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value], index) => ({
        name,
        value,
        color:
          CATEGORY_COLORS[name] ??
          FALLBACK_COLORS[index % FALLBACK_COLORS.length],
        display: formatINR(value),
      }))
  }, [expenseTransactions, resolveCategory, toAmount, formatINR])

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between transition hover:border-gray-200 hover:shadow-sm">
      {/* Heading */}
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-4">
          Expenses Overview
        </h3>

        {/* Donut Chart with Centered Overlay */}
        <div className="relative w-full h-48 flex items-center justify-center">
          <ChartErrorBoundary
            fallback={<SvgDonutFallback data={data} total={totalExpense} />}
          >
            <ResponsiveContainer width="100%" height={192} minWidth={0} minHeight={0}>
              <PieChart>
                <Tooltip
                  formatter={(value) => [formatINR(value), 'Amount']}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #f3f4f6',
                    fontSize: '12px',
                  }}
                />
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </ChartErrorBoundary>

          {/* Centered Ring Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-gray-400 font-medium">Total Expense</span>
            <span className="text-lg font-bold text-gray-900">
              {formatINR(totalExpense)}
            </span>
          </div>
        </div>
      </div>

      {/* Category Legend List */}
      <div className="mt-4 space-y-2.5">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-600 font-medium">{item.name}</span>
            </div>
            <span className="font-bold text-gray-900">{item.display}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExpenseChart
