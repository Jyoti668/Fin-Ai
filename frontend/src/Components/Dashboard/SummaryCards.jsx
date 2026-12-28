import { FaWallet, FaArrowUp, FaArrowDown, FaPiggyBank } from 'react-icons/fa'
import { useFinance } from '../../context/FinanceContext'

function SummaryCards() {
  const { totalIncome, totalExpense, netSavings, savingsPercentage, formatINR } =
    useFinance()

  const summaryData = [
    {
      title: 'Total Balance',
      value: formatINR(netSavings),
      icon: FaWallet,
      iconBg: 'bg-indigo-50 text-[#5b3df5]',
      trend: `${savingsPercentage}% net balance`,
      trendColor: netSavings >= 0 ? 'text-emerald-600' : 'text-rose-500',
    },
    {
      title: 'Total Income',
      value: formatINR(totalIncome),
      icon: FaArrowUp,
      iconBg: 'bg-emerald-50 text-emerald-600',
      trend: '+12.4% this month',
      trendColor: 'text-emerald-600',
    },
    {
      title: 'Total Expense',
      value: formatINR(totalExpense),
      icon: FaArrowDown,
      iconBg: 'bg-rose-50 text-rose-500',
      trend: `${totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0}% of income`,
      trendColor: 'text-rose-500',
    },
    {
      title: 'Net Savings',
      value: formatINR(netSavings),
      icon: FaPiggyBank,
      iconBg: 'bg-blue-50 text-blue-600',
      trend: `${savingsPercentage}% saved`,
      trendColor: netSavings >= 0 ? 'text-emerald-600' : 'text-rose-500',
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
      {summaryData.map((item) => {
        const Icon = item.icon
        return (
          <div
            key={item.title}
            className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:border-gray-200 hover:shadow-md hover:-translate-y-1 transition duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500 mb-2">{item.title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{item.value}</h3>
              </div>
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg ${item.iconBg}`}
              >
                <Icon />
              </div>
            </div>
            <p className={`text-xs font-medium ${item.trendColor}`}>
              {item.trend}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default SummaryCards
