import { useMemo, useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import { useTheme } from '../../context/ThemeContext'

const LIGHT_CATEGORY_COLORS = {
  'Food & Dining': '#5b6cf9',
  Housing: '#7c5cf6',
  Transport: '#2aa89b',
}

const DARK_CATEGORY_COLORS = {
  'Food & Dining': '#6f80f7',
  Housing: '#8e74f4',
  Transport: '#3eb5a8',
}

const LIGHT_FALLBACK_COLORS = ['#e07a9a', '#d99b43', '#5b6cf9', '#7c5cf6', '#2aa89b']
const DARK_FALLBACK_COLORS = ['#d4829c', '#d1a158', '#6f80f7', '#8e74f4', '#3eb5a8']

const polarToCartesian = (cx, cy, radius, angleDeg) => {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  }
}

const createDonutSlicePath = (cx, cy, innerR, outerR, startAngle, endAngle) => {
  const p1 = polarToCartesian(cx, cy, outerR, startAngle)
  const p2 = polarToCartesian(cx, cy, outerR, endAngle)
  const p3 = polarToCartesian(cx, cy, innerR, endAngle)
  const p4 = polarToCartesian(cx, cy, innerR, startAngle)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0

  return [
    `M ${p1.x.toFixed(3)} ${p1.y.toFixed(3)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(3)} ${p2.y.toFixed(3)}`,
    `L ${p3.x.toFixed(3)} ${p3.y.toFixed(3)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(3)} ${p4.y.toFixed(3)}`,
    'Z',
  ].join(' ')
}

function ExpenseChart() {
  const { expenseTransactions, totalExpense, resolveCategory, toAmount, formatINR } =
    useFinance()
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [activeIndex, setActiveIndex] = useState(null)

  const data = useMemo(() => {
    const categoryPalette = isDark ? DARK_CATEGORY_COLORS : LIGHT_CATEGORY_COLORS
    const fallbackPalette = isDark ? DARK_FALLBACK_COLORS : LIGHT_FALLBACK_COLORS

    const totals = new Map()
    expenseTransactions.forEach((tx) => {
      const category = resolveCategory(tx.category ?? tx.categoryName ?? tx.source)
      totals.set(category, (totals.get(category) ?? 0) + toAmount(tx.amount))
    })

    let fallbackIdx = 0
    return [...totals.entries()]
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => {
        const mappedColor = categoryPalette[name]
        const color =
          mappedColor ?? fallbackPalette[fallbackIdx++ % fallbackPalette.length]
        return {
          name,
          value,
          color,
          display: formatINR(value),
        }
      })
  }, [expenseTransactions, resolveCategory, toAmount, formatINR, isDark])

  const slices = useMemo(() => {
    const sum = data.reduce((acc, item) => acc + item.value, 0)
    if (sum <= 0) return []

    const cx = 100
    const cy = 100
    const innerR = 54
    const outerR = 76
    const activeInnerR = 49
    const activeOuterR = 88
    const popOffset = 8

    if (data.length === 1) {
      const single = data[0]
      return [
        {
          ...single,
          index: 0,
          path: [
            createDonutSlicePath(cx, cy, innerR, outerR, -90, 90),
            createDonutSlicePath(cx, cy, innerR, outerR, 90, 270),
          ].join(' '),
          activePath: [
            createDonutSlicePath(cx, cy, activeInnerR, activeOuterR, -90, 90),
            createDonutSlicePath(cx, cy, activeInnerR, activeOuterR, 90, 270),
          ].join(' '),
          tx: 0,
          ty: -popOffset,
        },
      ]
    }

    let currentAngle = -90
    return data.map((item, index) => {
      const sweep = (item.value / sum) * 360
      const pad = Math.min(3, sweep * 0.25)
      const startAngle = currentAngle + pad / 2
      const endAngle = currentAngle + sweep - pad / 2
      const midAngle = (startAngle + endAngle) / 2
      const midRad = (midAngle * Math.PI) / 180
      currentAngle += sweep

      return {
        ...item,
        index,
        path: createDonutSlicePath(cx, cy, innerR, outerR, startAngle, endAngle),
        activePath: createDonutSlicePath(
          cx,
          cy,
          activeInnerR,
          activeOuterR,
          startAngle,
          endAngle
        ),
        tx: Math.cos(midRad) * popOffset,
        ty: Math.sin(midRad) * popOffset,
      }
    })
  }, [data])

  const resolvedActiveIndex =
    activeIndex !== null && activeIndex < data.length ? activeIndex : null
  const activeItem =
    resolvedActiveIndex !== null ? data[resolvedActiveIndex] : null

  const handleSelect = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between transition hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm">
      {/* Heading */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
          Expenses Overview
        </h3>

        {/* Donut Chart with Centered Overlay */}
        <div className="relative w-full h-52 flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="w-48 h-48 overflow-visible"
            role="img"
            aria-label="Expenses overview donut chart"
          >
            {slices.map((slice) => {
              const isSelected = resolvedActiveIndex === slice.index
              return (
                <path
                  key={slice.name}
                  d={isSelected ? slice.activePath : slice.path}
                  fill={slice.color}
                  onClick={() => handleSelect(slice.index)}
                  style={{
                    transform: isSelected
                      ? `translate(${slice.tx.toFixed(2)}px, ${slice.ty.toFixed(2)}px)`
                      : 'translate(0px, 0px)',
                    filter: isSelected
                      ? isDark
                        ? 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.55))'
                        : 'drop-shadow(0 8px 14px rgba(15, 23, 42, 0.2))'
                      : 'none',
                    transition:
                      'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), filter 260ms ease',
                  }}
                  className="cursor-pointer outline-none"
                />
              )
            })}
          </svg>

          {/* Centered Ring Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate max-w-[110px]">
              {activeItem ? activeItem.name : 'Total Expense'}
            </span>
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {activeItem ? activeItem.display : formatINR(totalExpense)}
            </span>
          </div>
        </div>
      </div>

      {/* Category Legend List */}
      <div className="mt-4 space-y-1.5">
        {data.map((item, index) => {
          const isSelected = resolvedActiveIndex === index
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => handleSelect(index)}
              className={`w-full flex items-center justify-between text-xs px-2.5 py-1.5 rounded-lg transition cursor-pointer ${
                isSelected
                  ? 'bg-slate-100 dark:bg-slate-800/70'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-600 dark:text-slate-300 font-medium truncate">
                  {item.name}
                </span>
              </div>
              <span className="font-bold text-slate-900 dark:text-slate-100 shrink-0 ml-2">
                {item.display}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ExpenseChart
