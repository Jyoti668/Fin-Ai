import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  FaTimes,
  FaWallet,
  FaMoneyBillWave,
  FaChartBar,
  FaRobot,
  FaCog,
  FaSignOutAlt,
} from 'react-icons/fa'
import { MdDashboard } from 'react-icons/md'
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

function MobileMenu({ isOpen, setIsOpen }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    try {
      localStorage.removeItem('token')
      localStorage.removeItem('authToken')
      sessionStorage.clear()
    } catch {
      // Ignore storage errors
    }
    setIsOpen(false)
    navigate('/')
  }

  return (
    <div
      className={`fixed inset-0 bg-slate-900/50 z-40 lg:hidden transition-opacity ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      onClick={() => setIsOpen(false)}
    >
      {/* Drawer */}
      <aside
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-0 left-0 w-[260px] h-screen bg-white dark:bg-[#111827] border-r border-slate-200 dark:border-slate-800 z-50 p-5 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-[#5b3df5]"
            >
              Fin
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition cursor-pointer"
              aria-label="Close menu"
            >
              <FaTimes size={14} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {menus.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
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
    </div>
  )
}

export default MobileMenu
