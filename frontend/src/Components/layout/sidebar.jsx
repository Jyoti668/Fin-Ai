import { Link, NavLink } from 'react-router-dom'
import { MdDashboard } from 'react-icons/md'
import {
  FaWallet,
  FaMoneyBillWave,
  FaChartBar,
  FaRobot,
  FaCog,
} from 'react-icons/fa'
import { BsStack } from 'react-icons/bs'
import { BiSolidReport } from 'react-icons/bi'

const menus = [
  { name: 'Dashboard', path: '/dashboard', icon: MdDashboard },
  { name: 'Income', path: '/income', icon: FaMoneyBillWave },
  { name: 'Expense', path: '/expenses', icon: FaWallet },
  { name: 'Categories', path: '/categories', icon: BsStack },
  { name: 'Budgets', path: '/budgets', icon: FaChartBar },
  { name: 'Reports', path: '/reports', icon: BiSolidReport },
  { name: 'Ai Advisor', path: '/ai-advisor', icon: FaRobot },
  { name: 'Settings', path: '/settings', icon: FaCog },
]

function Sidebar() {
  return (
    <aside className="w-[250px] bg-white border-r border-gray-100 h-screen fixed top-0 px-5 py-6 hidden lg:block overflow-y-auto">
      <Link to="/" className="text-2xl font-bold text-[#5b3df5] mb-10 block">
        Fin
      </Link>

      <div className="flex flex-col gap-2">
        {menus.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#5b3df5] text-white'
                    : 'text-gray-600 hover:bg-indigo-50 hover:text-[#5b3df5]'
                }`
              }
            >
              <Icon />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </div>

      <div className="mt-12 bg-[#f8f7ff] border border-[#ddd8ff] rounded-2xl p-4 transition hover:border-gray-200 hover:shadow-sm">
        <p className="text-sm font-semibold mb-2">Your AI Financial Assistant</p>
        <p className="text-xs text-gray-500 mb-4">
          Get smart monthly insights and improve your saving habits.
        </p>

        <NavLink
          to="/ai-advisor"
          className="w-full bg-[#5b3df5] hover:bg-[#4a2ee0] text-white py-2 rounded-lg text-sm font-medium text-center block transition"
        >
          AI Financial Advisor
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
