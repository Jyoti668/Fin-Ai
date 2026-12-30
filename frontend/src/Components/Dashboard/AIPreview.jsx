import { Link } from 'react-router-dom'
import { FaRobot } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'

function AIPreview() {
  return (
    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between transition hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm">
      <div>
        {/* Top Icon Badge */}
        <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-indigo-50 dark:bg-indigo-500/10 text-[#5b3df5] dark:text-indigo-400 mb-3">
          <FaRobot size={18} />
        </div>

        {/* Heading */}
        <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-4">
          AI Quick Insight
        </h3>

        {/* 3 Stacked Insight Cards */}
        <div className="space-y-3">
          <div className="bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 rounded-xl text-xs text-slate-600 dark:text-slate-300 p-3.5 leading-relaxed">
            Shopping expenses are rising faster than average.
          </div>
          <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 rounded-xl text-xs text-slate-600 dark:text-slate-300 p-3.5 leading-relaxed">
            3 recurring subscriptions detected this month.
          </div>
          <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 rounded-xl text-xs text-slate-600 dark:text-slate-300 p-3.5 leading-relaxed">
            Potential monthly saving opportunity:{' '}
            <span className="font-bold text-slate-900 dark:text-slate-100">₹3,200</span>
          </div>
        </div>
      </div>

      <Link
        to="/ai-advisor"
        className="w-full bg-[#5b3df5] hover:bg-[#4c30d9] active:bg-[#4329c4] text-white py-3 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition cursor-pointer mt-4 text-center"
      >
        View Full AI Advisory <FaArrowRightLong />
      </Link>
    </div>
  )
}

export default AIPreview
