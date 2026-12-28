import React from 'react'
import { Link } from 'react-router-dom'
import { FaRobot } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'

function AIPreview() {
  return (
    <div className='bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between'>
      <div>
        {/* Top Icon Badge */}
        <div className='w-11 h-11 rounded-xl flex items-center justify-center bg-[#f4f1ff] text-[#5b3df5] mb-3'>
          <FaRobot size={18} />
        </div>

        {/* Heading */}
        <h3 className='font-bold text-gray-900 text-base mb-4'>
          AI Quick Insight
        </h3>

        {/* 3 Stacked Insight Cards */}
        <div className='space-y-3'>
          <div className='bg-[#f8f7ff] border border-[#ddd8ff] rounded-xl text-xs text-gray-700 p-3.5 leading-relaxed'>
            Shopping expenses are rising faster than average.
          </div>
          <div className='bg-red-50 border border-red-100 rounded-xl text-xs text-gray-700 p-3.5 leading-relaxed'>
            3 recurring subscriptions detected this month.
          </div>
          <div className='bg-red-50 border border-red-100 rounded-xl text-xs text-gray-700 p-3.5 leading-relaxed'>
            Potential monthly saving opportunity:{' '}
            <span className='font-bold text-gray-900'>₹3,200</span>
          </div>
        </div>
      </div>

      <Link
        to="/ai-advisor"
        className='w-full bg-[#5b3df5] text-white py-3 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 hover:bg-[#4a2ee0] transition cursor-pointer mt-4 text-center block'
      >
        View Full AI Advisory <FaArrowRightLong />
      </Link>
    </div>
  )
}

export default AIPreview
