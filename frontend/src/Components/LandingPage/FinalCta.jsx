import React from 'react'
import { Link } from 'react-router-dom'

function FinalCta() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm px-6 py-16 md:py-20 text-center max-w-5xl mx-auto">
        {/* Centered Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 max-w-2xl mx-auto leading-tight mb-5">
          Start Managing Money With More Clarity
        </h2>
        {/* Centered Subtitle */}
        <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-7 mb-8">
          Create your account, track daily finances, use AI to reduce unnecessary
          spending and build stronger monthly savings habits.
        </p>
        {/* Primary CTA Button */}
        <Link
          to="/register"
          className="inline-block px-8 py-4 bg-[#3730a3] hover:bg-[#312e81] text-white font-semibold text-sm rounded-xl shadow-sm transition cursor-pointer"
        >
          Create Your Free Account
        </Link>
      </div>
    </section>
  )
}

export default FinalCta
