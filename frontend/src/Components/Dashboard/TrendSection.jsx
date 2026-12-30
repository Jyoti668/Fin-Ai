// In Dashboard.jsx, render <TrendSection /> directly below the top cards grid, outside any column wrapper, so it spans the full width.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import { useTheme } from '../../context/ThemeContext'

const INCOME_COLOR = '#4ca154'
const EXPENSE_COLOR = '#6a5ae0'

const DEMO_INCOME = [
  2500, 3200, 2800, 3500, 3000, 4200, 3900, 4500, 4100, 4700,
  4300, 4800, 5100, 4900, 5300, 5000, 5500, 5200, 5700, 5400,
  5900, 5600, 6100, 5800, 6300, 6000, 6500, 6200, 6800, 7000,
]

const DEMO_EXPENSE = [
  1200, 1800, 1500, 2000, 1700, 2100, 2500, 2400, 2200, 2600,
  2800, 2500, 3000, 2700, 3200, 2900, 3400, 3100, 3600, 3300,
  3800, 3500, 4000, 3700, 4200, 3900, 4300, 4100, 4500, 4700,
]

const MONTHS = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun',
  'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
]

const CHART_HEIGHT = 290
const PADDING = { top: 12, right: 12, bottom: 30, left: 62 }
const PLOT_HEIGHT = CHART_HEIGHT - PADDING.top - PADDING.bottom
const TOOLTIP_WIDTH = 168
const Y_INTERVALS = 4

const numberFormatter = new Intl.NumberFormat('en-IN')

const formatNumber = (value) => numberFormatter.format(Math.round(value) || 0)

const formatINR = (value) => `₹${formatNumber(value)}`

const toAmount = (value) => {
  const amount = Number(String(value ?? '').replace(/[₹,\s]/g, ''))
  return Number.isFinite(amount) ? Math.abs(amount) : 0
}

const sum = (values) => values.reduce((total, value) => total + value, 0)

const parseDate = (value) => {
  if (value === null || value === undefined || value === '') return null

  const text = String(value).trim()
  const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (iso) return new Date(iso[1], iso[2] - 1, iso[3])

  const named = text.match(
    /^(\d{1,2})[\s-]+([a-z]{3})[a-z]*\.?(?:[\s,-]+(\d{4}))?$/i
  )
  const month = named ? MONTHS.indexOf(named[2].toLowerCase()) : -1
  if (month >= 0) {
    return new Date(named[3] ?? new Date().getFullYear(), month, named[1])
  }

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

// Undated entries count towards today so they are never silently dropped.
const toEntry = (tx) => ({
  amount: toAmount(tx.amount),
  date: parseDate(tx.date) ?? parseDate(tx.createdAt) ?? new Date(),
})

const buildSeries = (incomes, expenses) => {
  const incomeEntries = incomes.map(toEntry)
  const expenseEntries = expenses.map(toEntry)
  const entries = [...incomeEntries, ...expenseEntries]

  if (entries.length === 0) {
    return { month: new Date(), income: DEMO_INCOME, expense: DEMO_EXPENSE }
  }

  const month = entries.reduce(
    (latest, { date }) => (date > latest ? date : latest),
    entries[0].date
  )
  const dayCount = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0
  ).getDate()

  const toDailyTotals = (list) => {
    const totals = Array(dayCount).fill(0)

    list.forEach(({ date, amount }) => {
      const isSameMonth =
        date.getFullYear() === month.getFullYear() &&
        date.getMonth() === month.getMonth()

      if (isSameMonth) totals[date.getDate() - 1] += amount
    })

    return totals
  }

  return {
    month,
    income: toDailyTotals(incomeEntries),
    expense: toDailyTotals(expenseEntries),
  }
}

const getTickStep = (maxValue) => {
  if (maxValue <= 0) return 1000

  const rawStep = maxValue / Y_INTERVALS
  const magnitude = 10 ** Math.floor(Math.log10(rawStep))
  const factor = [1, 2, 2.5, 5, 10].find((f) => f * magnitude >= rawStep)

  return factor * magnitude
}

const getSmoothPath = (points) =>
  points.reduce((path, { x, y }, index) => {
    if (index === 0) return `M ${x} ${y}`

    const previous = points[index - 1]
    const middle = (previous.x + x) / 2

    return `${path} C ${middle} ${previous.y}, ${middle} ${y}, ${x} ${y}`
  }, '')

function LegendItem({ label, color }) {
  return (
    <span className="flex items-center gap-1.5 text-sm" style={{ color }}>
      <svg width="18" height="10" aria-hidden="true">
        <line x1="0" y1="5" x2="18" y2="5" stroke={color} strokeWidth="2" />
        <circle cx="9" cy="5" r="3" fill="white" stroke={color} strokeWidth="2" />
      </svg>
      {label}
    </span>
  )
}

function TrendChart({ month, income, expense, incomeColor, expenseColor }) {
  const containerRef = useRef(null)
  const [width, setWidth] = useState(0)
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width)
    )
    observer.observe(containerRef.current)

    return () => observer.disconnect()
  }, [])

  const dayCount = income.length
  const plotWidth = Math.max(width - PADDING.left - PADDING.right, 0)
  const tickStep = getTickStep(Math.max(...income, ...expense))
  const maxTick = tickStep * Y_INTERVALS
  const labelInterval = width < 500 ? 6 : 3

  const getX = (index) => PADDING.left + (index / (dayCount - 1)) * plotWidth
  const getY = (value) => PADDING.top + PLOT_HEIGHT * (1 - value / maxTick)
  const toPoints = (values) =>
    values.map((value, index) => ({ x: getX(index), y: getY(value) }))

  const lines = [
    { name: 'Expense', values: expense, color: expenseColor },
    { name: 'Income', values: income, color: incomeColor },
  ]

  const active =
    activeIndex === null ? null : Math.min(activeIndex, dayCount - 1)
  const activeX = active === null ? 0 : getX(active)
  const preferredLeft =
    activeX + 12 + TOOLTIP_WIDTH <= width
      ? activeX + 12
      : activeX - 12 - TOOLTIP_WIDTH
  const tooltipLeft = Math.max(
    0,
    Math.min(preferredLeft, width - TOOLTIP_WIDTH)
  )

  const handlePointer = (event) => {
    if (plotWidth === 0) return

    const { left } = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - left - PADDING.left) / plotWidth
    const index = Math.round(ratio * (dayCount - 1))

    setActiveIndex(Math.max(0, Math.min(index, dayCount - 1)))
  }

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'mouse') setActiveIndex(null)
  }

  return (
    <div
      ref={containerRef}
      className="relative mt-6 w-full touch-pan-y"
      style={{ height: CHART_HEIGHT }}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={handlePointerLeave}
    >
      {width > 0 && (
        <svg
          width={width}
          height={CHART_HEIGHT}
          className="absolute inset-0"
          role="img"
          aria-label="Daily income and expense trend"
        >
          {Array.from({ length: Y_INTERVALS + 1 }, (_, index) => {
            const value = tickStep * index

            return (
              <text
                key={value}
                x={PADDING.left - 12}
                y={getY(value) + 4}
                textAnchor="end"
                className="fill-slate-500 dark:fill-slate-400 text-xs"
              >
                {formatNumber(value)}
              </text>
            )
          })}

          {income.map((_, index) =>
            index % labelInterval === 0 ? (
              <text
                key={index}
                x={getX(index)}
                y={CHART_HEIGHT - 8}
                textAnchor="middle"
                className="fill-slate-500 dark:fill-slate-400 text-xs"
              >
                {index + 1}
              </text>
            ) : null
          )}

          {active !== null && (
            <line
              x1={activeX}
              x2={activeX}
              y1={PADDING.top}
              y2={PADDING.top + PLOT_HEIGHT}
              className="stroke-slate-200 dark:stroke-slate-700"
              strokeWidth="1"
            />
          )}

          {lines.map(({ name, values, color }) => (
            <path
              key={name}
              d={getSmoothPath(toPoints(values))}
              fill="none"
              stroke={color}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}

          {active !== null &&
            lines.map(({ name, values, color }) => (
              <circle
                key={name}
                cx={activeX}
                cy={getY(values[active])}
                r="4.5"
                fill={color}
                stroke="white"
                strokeWidth="2"
              />
            ))}
        </svg>
      )}

      {active !== null && (
        <div
          className="pointer-events-none absolute top-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] p-3 text-sm shadow-md"
          style={{ left: tooltipLeft, width: TOOLTIP_WIDTH }}
        >
          <p className="font-medium text-slate-900 dark:text-slate-100">
            {active + 1} {month.toLocaleString('en-IN', { month: 'short' })}
          </p>
          {lines.map(({ name, values, color }) => (
            <p key={name} className="mt-2" style={{ color }}>
              {name}: {formatINR(values[active])}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

function TrendSection({
  incomeTransactions: propIncomes,
  expenseTransactions: propExpenses,
  totalIncome: propTotalIncome,
  totalExpense: propTotalExpense,
}) {
  const finance = useFinance()
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const incomeColor = isDark ? '#3eb5a8' : '#2aa89b'
  const expenseColor = isDark ? '#8e74f4' : '#7c5cf6'

  const incomes =
    Array.isArray(propIncomes) && propIncomes.length > 0
      ? propIncomes.filter(Boolean)
      : finance.incomeTransactions
  const expenses =
    Array.isArray(propExpenses) && propExpenses.length > 0
      ? propExpenses.filter(Boolean)
      : finance.expenseTransactions

  const series = useMemo(
    () => buildSeries(incomes, expenses),
    [incomes, expenses]
  )

  const incomeTotal = toAmount(
    propTotalIncome ?? (incomes.length > 0 ? finance.totalIncome : sum(series.income))
  )
  const expenseTotal = toAmount(
    propTotalExpense ?? (expenses.length > 0 ? finance.totalExpense : sum(series.expense))
  )
  const monthLabel = series.month.toLocaleString('en-IN', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <section className="w-full min-w-0 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          30 Days Income vs Expense Trend
        </h2>
        <span className="text-sm text-slate-500 dark:text-slate-400">{monthLabel}</span>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Income</p>
          <p
            className="mt-1 text-xl font-bold break-words"
            style={{ color: incomeColor }}
          >
            {formatINR(incomeTotal)}
          </p>
        </div>
        <div className="rounded-xl bg-indigo-50 dark:bg-indigo-500/10 p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Expense</p>
          <p
            className="mt-1 text-xl font-bold break-words"
            style={{ color: expenseColor }}
          >
            {formatINR(expenseTotal)}
          </p>
        </div>
      </div>

      <TrendChart {...series} incomeColor={incomeColor} expenseColor={expenseColor} />

      <div className="mt-3 flex justify-center gap-4">
        <LegendItem label="Expense" color={expenseColor} />
        <LegendItem label="Income" color={incomeColor} />
      </div>
    </section>
  )
}

export default TrendSection