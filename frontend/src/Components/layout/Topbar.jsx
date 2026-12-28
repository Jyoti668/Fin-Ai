import { MdMenu } from 'react-icons/md'
import { FaBell } from 'react-icons/fa'
import { useFinance } from '../../context/FinanceContext'

function Topbar({ title, setIsOpen }) {
  const { userProfile } = useFinance()
  const displayName = userProfile?.fullName?.trim() || 'Jyoti Dhayal'
  const avatarInitial = displayName.charAt(0).toUpperCase()

  return (
    <div className="w-full bg-white border border-gray-100 rounded-2xl px-4 sm:px-6 py-4 flex items-center justify-between mb-6">
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-10 h-10 rounded-full border border-gray-100 flex lg:hidden items-center justify-center cursor-pointer hover:bg-gray-50 transition"
          aria-label="Open menu"
        >
          <MdMenu size={20} />
        </button>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">{title}</h2>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition cursor-pointer"
          aria-label="Notifications"
        >
          <FaBell size={16} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#5b3df5] text-white flex items-center justify-center font-semibold text-sm">
            {avatarInitial}
          </div>
          <span className="text-sm font-semibold text-gray-800 hidden sm:block">
            {displayName}
          </span>
        </div>
      </div>
    </div>
  )
}

export default Topbar
