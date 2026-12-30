import React from 'react'
import { FaWallet } from "react-icons/fa";
import { FaRobot } from "react-icons/fa6";
import { FaChartLine } from "react-icons/fa";
import { FaBullseye } from "react-icons/fa";
import { BiSolidReport } from "react-icons/bi";
import { BsStack } from "react-icons/bs";

function FeaturesSection() {
    const features = [
  {
    icon: <FaWallet />,
    title: "Track Every Income & Expense",
    desc: "Maintain a complete record of all your salary, freelancing, bills, shopping and daily spending transactions.",
  },
  {
    icon: <FaRobot />,
    title: "AI Financial Advisory",
    desc: "Receive smart monthly analysis, saving opportunities, money waste alerts and AI generated budget suggestions.",
  },
  {
    icon: <FaChartLine />,
    title: "Budget & Category Insights",
    desc: "Understand where your money goes with category wise spending, limits, overspending warnings and monthly control.",
  },
  {
    icon: <FaBullseye />,
    title: "Financial Goals Tracking",
    desc: "Create saving goals for emergency fund, gadgets, vacations or investments and monitor your progress visually.",
  },
  {
    icon: <BiSolidReport />,
    title: "Professional Monthly Reports",
    desc: "Generate financial summaries with total income, total expense, net savings and monthly behavioral observations.",
  },
  {
    icon: <BsStack />,
    title: "Unified Financial Dashboard",
    desc: "Everything from transactions to AI chat advisor stays in one responsive and centralized dashboard experience.",
  },
]
    

  return (
    <section id='features' className='max-w-7xl mx-auto px-6 lg:px-10 pb-20 scroll-mt-24'>
      <div className='text-center mb-14'>
        <h2 className='text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4'>
          Everything You Need For Smarter Money Control
        </h2>
        <p className='text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-8'>
          Fin AI combines expense management, savings discipline and intelligent AI analysis into one easy dashboard.
        </p>
      </div>

      <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {features.map((data,index) => (
          <div
            key={index}
            className='bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition'
          >
            <div className='w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-[#5b3df5] dark:text-indigo-400 flex items-center justify-center text-xl mb-5 mx-auto'>
              {data.icon}
            </div>

            <h3 className='font-semibold text-lg text-slate-900 dark:text-slate-100 mb-3'>{data.title}</h3>
            <p className='text-slate-500 dark:text-slate-400 text-sm leading-7'>{data.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeaturesSection