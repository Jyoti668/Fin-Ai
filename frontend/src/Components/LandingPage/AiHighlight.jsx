import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaRobot,
  FaCheck,
  FaBrain,
  FaTriangleExclamation,
  FaSliders,
  FaComments,
} from 'react-icons/fa6'

const highlights = [
  'AI scans monthly expenses and finds unusual spending patterns.',
  'Detects subscriptions, impulse shopping and recurring money leaks.',
  'Builds a practical category wise budget recommendation.',
  'Lets users directly chat and ask personalized financial questions.',
]

const cards = [
  {
    icon: FaBrain,
    title: 'AI Spending Analysis',
    description:
      'AI identifies top categories, rising expenses and unstable spending patterns.',
  },
  {
    icon: FaTriangleExclamation,
    title: 'Money Waste Detection',
    description:
      'Recurring subscriptions and hidden small leakages are automatically highlighted.',
  },
  {
    icon: FaSliders,
    title: 'Budget Recommendation',
    description:
      'AI creates a safer monthly allocation model based on real usage behavior.',
  },
  {
    icon: FaComments,
    title: 'AI Chat Advisor',
    description:
      'Users can ask direct questions related to debt, saving, spending and planning.',
  },
]

function AiHighlight() {
  return (
    <section id="aiadvisor" className="max-w-7xl mx-auto px-6 lg:px-10 pb-20 scroll-mt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div>
            {/* Robot Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-[#5b3df5] dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <FaRobot className="text-sm" />
              <span>AI Financial Engine</span>
            </div>

            {/* Heading & Subtitle */}
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 leading-[1.2] mb-5">
              Not Just An Expense Tracker — A Real AI Financial Assistant
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-7 mb-8">
              FinWise AI continuously analyzes your financial behavior and gives
              practical money management suggestions instead of generic charts
              alone.
            </p>

            {/* 4 Stacked Highlight Rows */}
            <div className="space-y-3 mb-9">
              {highlights.map((text, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3.5 bg-white/95 dark:bg-[#111827] backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 shadow-xs"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-[#5b3df5] dark:text-indigo-400 flex items-center justify-center text-xs">
                    <FaCheck />
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">{text}</p>
                </div>
              ))}
            </div>
            
            {/* Primary Action Button */}
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#5b3df5] text-white rounded-xl text-sm font-semibold hover:bg-[#4c30d9] active:bg-[#4329c4] transition-colors duration-200 shadow-sm cursor-pointer"
            >
              Experience AI Finance Planning →
            </Link>
          </div>
          {/* Right Column: 2x2 Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {cards.map((card, index) => {
              const Icon = card.icon
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-[#5b3df5] dark:text-indigo-400 flex items-center justify-center text-lg mb-4">
                      <Icon />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-2">
                      {card.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-6">
                      {card.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
    </section>
  )
}
export default AiHighlight