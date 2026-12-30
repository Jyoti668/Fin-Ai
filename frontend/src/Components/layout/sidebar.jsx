import { Link, NavLink, useNavigate } from 'react-router-dom'
import { MdDashboard } from 'react-icons/md'
import {
  FaWallet,
  FaMoneyBillWave,
  FaChartBar,
  FaRobot,
  FaCog,
  FaSignOutAlt,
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
  const navigate = useNavigate()

  const handleLogout = () => {
    try {
      localStorage.removeItem('token')
      localStorage.removeItem('authToken')
      sessionStorage.clear()
    } catch {
      // Ignore storage errors
    }
    navigate('/')
  }

  return (
    <aside className="w-[250px] bg-white dark:bg-[#111827] border-r border-slate-200 dark:border-slate-800 h-screen fixed top-0 px-5 py-6 hidden lg:flex flex-col justify-between overflow-y-auto transition-colors duration-200">
      <div>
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
                      : 'text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800/70 hover:text-[#5b3df5] dark:hover:text-indigo-400'
                  }`
                }
              >
                <Icon />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </div>

        <div className="mt-8 bg-indigo-50/70 dark:bg-slate-800/70 border border-indigo-100 dark:border-slate-700 rounded-2xl p-4 transition hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
            Your AI Financial Assistant
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Get smart monthly insights and improve your saving habits.
          </p>

          <NavLink
            to="/ai-advisor"
            className="w-full bg-[#5b3df5] hover:bg-[#4c30d9] active:bg-[#4329c4] text-white py-2 rounded-lg text-sm font-medium text-center block transition"
          >
            AI Financial Advisor
          </NavLink>
        </div>
      </div>

      {/* Bottom Logout Button */}
      <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 dark:hover:bg-rose-500/10 dark:hover:text-rose-400 dark:hover:border-rose-500/30 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <FaSignOutAlt size={15} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
