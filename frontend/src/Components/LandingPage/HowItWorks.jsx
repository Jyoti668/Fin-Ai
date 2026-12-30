import React from 'react'

function HowItWorks() {
    const steps = [
        {
            step:'01',
            title: 'Create Your Account',
            description: 'Register, login and set your monthly financial target to begin structured money tracking.',
        },
        {
            step:'02',
            title: 'Add Income & Daily Expenses',
            description: 'Record all transactions in categories like food, shopping, transport, housing, salary and bills.',
        },
        {
            step:'03',
            title: 'Monitor Dashboard & Reports',
            description: 'Use charts, monthly reports, budget planners and category analysis to understand your habits.',
        },
        {
            step:'04',
            title: 'Use AI To Improve Savings',
            description: 'Get AI based waste detection, smart recommendations and ask personalized financial questions anytime.',
        },
    ]

  return (
    <section id="how-it-works" className="max-w-7xl mx-auto px-6 lg:px-10 pb-20 scroll-mt-24">
      {/* Section Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          How FinWise AI Works
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-8 text-base">
          A simple but powerful workflow that transforms random monthly spending into organized financial discipline.
        </p>
      </div>
      {/* 4-Step Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((item) => (
          <div
            key={item.step}
            className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-200 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-sm font-bold text-[#5b3df5] dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 rounded-full mb-4">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-6">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks
