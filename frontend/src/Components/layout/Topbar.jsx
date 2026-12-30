import { MdMenu } from 'react-icons/md'
import { FaBell } from 'react-icons/fa'
import { useFinance } from '../../context/FinanceContext'
import ThemeToggle from '../ThemeToggle'

function Topbar({ title, setIsOpen }) {
  const { userProfile } = useFinance()
  const displayName = userProfile?.fullName?.trim() || 'Jyoti Dhayal'
  const avatarInitial = displayName.charAt(0).toUpperCase()

  return (
    <div className="w-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl px-4 sm:px-6 py-4 flex items-center justify-between mb-6 transition-colors duration-200">
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex lg:hidden items-center justify-center cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label="Open menu"
        >
          <MdMenu size={20} />
        </button>
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <ThemeToggle />
        <button
          type="button"
          className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          aria-label="Notifications"
        >
          <FaBell size={16} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#5b3df5] text-white flex items-center justify-center font-semibold text-sm">
            {avatarInitial}
          </div>
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 hidden sm:block">
            {displayName}
          </span>
        </div>
      </div>
    </div>
  )
}

export default Topbar
