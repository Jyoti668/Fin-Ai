import { Link, NavLink } from 'react-router-dom'
import {
  FaTimes,
  FaWallet,
  FaMoneyBillWave,
  FaChartBar,
  FaRobot,
  FaCog,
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
  return (
    <div
      className={`fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      onClick={() => setIsOpen(false)}
    >
      {/* Drawer */}
      <aside
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-0 left-0 w-[260px] h-screen bg-white z-50 p-5 overflow-y-auto transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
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
            className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900 transition cursor-pointer"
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
      </aside>
    </div>
  )
}

export default MobileMenu
