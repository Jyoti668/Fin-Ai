import React from 'react'

function Stats() {
  const statsData = [
    { value: "10k+", label: "Transactions Tracked" },
    { value: "92%", label: "Users Improved Savings" },
    { value: "24/7", label: "AI financial Monitoring" },
    { value: "100%", label: "Responsive Dashboard Experince" },
  ]

  return (
    <section className='max-w-7xl mx-auto px-6 lg:px-10 pb-20'>
      <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-5'>
        {statsData.map((item) => (
          <div
            key={item.label}
            className='bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition'
          >
            <h3 className='text-3xl font-bold text-[#5b3df5] dark:text-indigo-400'>{item.value}</h3>
            <p className='text-slate-500 dark:text-slate-400 text-sm mt-1'>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
