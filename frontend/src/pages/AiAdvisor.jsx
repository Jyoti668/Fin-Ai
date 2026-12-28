import React from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../Components/layout/DashboardLayout'
import { FaRobot } from "react-icons/fa6";
import { FaArrowRight } from 'react-icons/fa';

function AiAdvisor() {
  const navigate = useNavigate();

  const spendingPatterns = [
    "Housing remained the highest spending category this month.",
    "Food & Dining consumed nearly 20% of total expenses.",
    "Shopping increased by 12% compared to previous month.",
    "Transport spending stayed within controlled budget.",
  ];

  const savingOpportunities = [
    "Reduce food delivery orders by ₹2,000 monthly.",
    "Pause or remove 2 low-value subscriptions.",
    "Move fixed 15% salary directly to savings.",
    "Set weekly shopping spending cap.",
  ];

  const moneyWaste = [
    "3 recurring subscriptions costing ₹1,200 detected.",
    "Frequent impulse UPI shopping payments noticed.",
    "Weekend entertainment exceeded usual pattern.",
    "Small repeated cash withdrawals indicate leakage.",
  ];

  const nextMonthBudget = [
    { category: "Housing", amount: "₹20,000" },
    { category: "Food & Dining", amount: "₹8,000" },
    { category: "Shopping", amount: "₹6,500" },
    { category: "Transport", amount: "₹4,500" },
    { category: "Entertainment", amount: "₹2,500" },
  ];

  return (
    <DashboardLayout title={"AI Financial Advisor"}>
      <div className='w-full space-y-5'>
        {/* Top Analysis Card */}
        <div className='bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 lg:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5'>
          <div className='min-w-0 flex-1'>
            <div className='flex items-center gap-3 mb-3'>
              <div className='w-11 h-11 rounded-xl bg-[#f4f1ff] text-[#5b3df5] flex items-center justify-center shrink-0'>
                <FaRobot />
              </div>
              <h3 className='text-lg sm:text-xl font-semibold text-gray-900'>
                AI Monthly Financial Analysis Ready
              </h3>
            </div>
            <p className='text-sm sm:text-base text-gray-500 leading-6 sm:leading-7 max-w-2xl'>
              Personalized financial observations generated after scanning your monthly income, expenses, recurring patterns, and saving behavior.
            </p>
          </div>

          <button
            type='button'
            onClick={() => navigate('/ai-chat')}
            className='px-5 sm:px-6 py-3.5 bg-[#5b3df5] text-white rounded-lg text-sm font-medium hover:bg-[#4c31db] transition cursor-pointer flex items-center justify-center gap-3 shrink-0 self-start lg:self-center'
          >
            Chat with Ai Advisor <FaArrowRight />
          </button>
        </div>

        {/* Executive Summary Card */}
        <div className='bg-[#f8f7ff] rounded-2xl border border-[#ddd8ff] p-5 sm:p-6 lg:p-7'>
          <h3 className='text-lg sm:text-xl font-semibold text-gray-900 mb-3'>
            AI Executive Summary
          </h3>
          <p className='text-sm sm:text-base text-gray-600 leading-6 sm:leading-7 max-w-4xl'>
            Your monthly finances are stable overall, but AI detected rising shopping frequency, recurring entertainment subscriptions, and slightly elevated food delivery spending. There is a clear opportunity to improve your monthly savings by restructuring category limits.
          </p>
        </div>

        {/* Insights Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
          {/* Spending Pattern Analysis */}
          <div className='bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 lg:p-7'>
            <h3 className='text-lg sm:text-xl font-semibold text-gray-900 mb-4'>
              Spending Pattern Analysis
            </h3>
            <div className='space-y-3'>
              {spendingPatterns.map((item) => (
                <div
                  key={item}
                  className='px-4 py-3.5 rounded-xl border border-gray-100 bg-white text-sm text-gray-600 leading-6'
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Smart Saving Opportunities */}
          <div className='bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 lg:p-7'>
            <h3 className='text-lg sm:text-xl font-semibold text-gray-900 mb-4'>
              Smart Saving Opportunities
            </h3>
            <div className='space-y-3'>
              {savingOpportunities.map((item) => (
                <div
                  key={item}
                  className='px-4 py-3.5 rounded-xl border border-[#ece9ff] bg-[#f8f7ff] text-sm text-gray-600 leading-6'
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Money Waste Detected */}
          <div className='bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 lg:p-7'>
            <h3 className='text-lg sm:text-xl font-semibold text-gray-900 mb-4'>
              Money Waste Detected
            </h3>
            <div className='space-y-3'>
              {moneyWaste.map((item) => (
                <div
                  key={item}
                  className='px-4 py-3.5 rounded-xl border border-rose-100 bg-[#fff8f8] text-sm text-gray-600 leading-6'
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Next Month Budget */}
          <div className='bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 lg:p-7'>
            <h3 className='text-lg sm:text-xl font-semibold text-gray-900 mb-4'>
              Recommended Next Month Budget
            </h3>
            <div className='divide-y divide-gray-100'>
              {nextMonthBudget.map((row) => (
                <div
                  key={row.category}
                  className='flex items-center justify-between py-3.5 first:pt-1 last:pb-1'
                >
                  <span className='text-sm sm:text-base text-gray-700'>
                    {row.category}
                  </span>
                  <span className='text-sm sm:text-base font-semibold text-gray-900'>
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AiAdvisor