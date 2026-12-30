import React from 'react'
import { Link } from 'react-router-dom'
import { FaChartPie } from 'react-icons/fa'
import { FaPiggyBank, FaRobot } from 'react-icons/fa6'
import { BiSolidReport } from 'react-icons/bi'

function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[3px] text-[#5b3df5] dark:text-indigo-400 mb-4">
          Smart Personal Finance Platform
        </p>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-slate-900 dark:text-slate-100 mb-5 max-w-xl">
          Track Money Smarter. Save Better With AI.
        </h1>

        <p className="text-slate-600 dark:text-slate-300 text-lg leading-8 mb-8 max-w-lg">
          Fin AI helps you manage income, expenses, budgets, reports and financial goals while AI continuously analyzes your habits to uncover money waste and saving opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Link
            to="/register"
            className="px-7 py-4 border border-gray-300 bg-white text-gray-800 rounded-xl text-sm font-medium shadow-sm transition-all duration-200 hover:bg-[#4c30d9] hover:border-[#4c30d9] hover:text-white hover:shadow-lg hover:shadow-[#5b3df5]/30 active:scale-95 active:bg-[#4329c4] active:shadow-sm cursor-pointer text-center"
          >
            Create Free Account
          </Link>
          <a
            href="#features"
            className="px-7 py-4 border border-gray-300 bg-white text-gray-800 rounded-xl text-sm font-medium shadow-sm transition-all duration-200 hover:bg-[#4c30d9] hover:border-[#4c30d9] hover:text-white hover:shadow-lg hover:shadow-[#5b3df5]/30 active:scale-95 active:bg-[#4329c4] active:shadow-sm cursor-pointer text-center"
          >
            Explore Features
          </a>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-400 font-medium">
          <span>✓ Income & Expense Tracking</span>
          <span>✓ AI Financial Advisory</span>
          <span>✓ Monthly Reports</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:translate-y-1 transition">
          <FaChartPie className="text-[#5b3df5] dark:text-indigo-400 text-2xl mb-4" />
          <h2 className="font-semibold text-lg text-slate-900 dark:text-slate-100 mb-2">
            Expense Analytics
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Visual spending category breakdown with charts.
          </p>
        </div>

        <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:translate-y-1 transition">
          <FaPiggyBank className="text-[#5b3df5] dark:text-indigo-400 text-2xl mb-4" />
          <h2 className="font-semibold text-lg text-slate-900 dark:text-slate-100 mb-2">
            Saving Planner
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Goal based monthly smart saving discipline.
          </p>
        </div>

        <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:translate-y-1 transition">
          <FaRobot className="text-[#5b3df5] dark:text-indigo-400 text-2xl mb-4" />
          <h2 className="font-semibold text-lg text-slate-900 dark:text-slate-100 mb-2">
            AI Insights
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            AI detects money leakage and wasteful habits.
          </p>
        </div>

        <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:translate-y-1 transition">
          <BiSolidReport className="text-[#5b3df5] dark:text-indigo-400 text-2xl mb-4" />
          <h2 className="font-semibold text-lg text-slate-900 dark:text-slate-100 mb-2">
            Monthly Reports
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Clear financial health summary every month.
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection