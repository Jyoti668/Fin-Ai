import React from 'react'
import { Link } from 'react-router-dom'
import { FaChartPie } from "react-icons/fa";
import { FaPiggyBank } from "react-icons/fa6";
import { FaRobot } from "react-icons/fa6";
import { BiSolidReport } from "react-icons/bi";



function HeroSection() {
  return (
    <section className='max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center'>
      <div>
        <p className='text-xs sm:text-sm font-semibold uppercase tracking-[3px] text-[#5b3df5] mb-4'>
          Smart Personal Finance Platform
        </p>

        <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-gray-900 mb-5 max-w-xl'>
          Track Money Smarter. Save Better With AI.
        </h1>

        <p className='text-gray-600 text-lg leading-8 mb-8 max-w-lg'>
          Fin AI helps you manage income, expenses, budgets, reports and financial goals while AI continuously analyzes your habits to uncover money waste and saving opportunities.
        </p>
        <div className='flex flex-col sm:flex-row gap-4 mb-8'>
          <Link
            to="/register"
            className='px-7 py-4 bg-[#5b3df5] text-white rounded-lg text-sm font-medium hover:bg-[#4c31db] transition cursor-pointer text-center'
          >
            Create Free Account
          </Link>
          <a
            href="#features"
            className='px-7 py-4 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-100 transition cursor-pointer text-center'
          >
            Explore Features
          </a>
        </div>
        <div className='flex flex-wrap gap-6 text-sm text-gray-500 font-medium'>
            <span>✓ Income & Expense Tracking</span>
            <span>✓ AI Financial Advisory</span>
            <span>✓ Monthly Reports</span>
        </div>
      </div>
      <div className='grid grid-cols-2 gap-5'>

        <div className='bg-white rounded-2xl border-black p-6 shadow-sm hover:translate-y-1 transition'>
            <FaChartPie className='text-[#5b3df5] text-2xl mb-4' />
            <h2 className='font-semibold text-lg mb-2'>Expense Analytics</h2>
            <p className='text-gray-500 text-sm'>Visual spending category breakdown with charts.</p>
        </div>
        <div className='bg-white rounded-2xl border-black p-6 shadow-sm hover:translate-y-1 transition'>
            <FaPiggyBank className='text-[#5b3df5] text-2xl mb-4' />
            <h2 className='font-semibold text-lg mb-2'>Saving Planner</h2>
            <p className='text-gray-500 text-sm'>Goal based monthly smart saving discipline.</p>
        </div>
        <div className='bg-white rounded-2xl border-black p-6 shadow-sm hover:translate-y-1 transition'>
            <FaRobot className='text-[#5b3df5] text-2xl mb-4' />
            <h2 className='font-semibold text-lg mb-2'>AI Insights</h2>
            <p className='text-gray-500 text-sm'>AI detects money leakage and wasteful habits.</p>
        </div>
        <div className='bg-white rounded-2xl border-black p-6 shadow-sm hover:translate-y-1 transition'>
            <BiSolidReport className='text-[#5b3df5] text-2xl mb-4' />
            <h2 className='font-semibold text-lg mb-2'>Monthly Reports</h2>
            <p className='text-gray-500 text-sm'>Clear financial health summary every month.</p>
        </div>

      </div>

    </section>
  )
}

export default HeroSection