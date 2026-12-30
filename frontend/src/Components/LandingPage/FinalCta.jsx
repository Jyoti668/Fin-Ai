import { Link } from 'react-router-dom'

function FinalCta() {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20">
      <div className="bg-white dark:bg-[#111827] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm px-6 py-16 md:py-20 text-center max-w-5xl mx-auto">
        {/* Centered Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 max-w-2xl mx-auto leading-tight mb-5">
          Start Managing Money With More Clarity
        </h2>
        {/* Centered Subtitle */}
        <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-7 mb-8">
          Create your account, track daily finances, use AI to reduce unnecessary
          spending and build stronger monthly savings habits.
        </p>
        {/* Primary CTA Button */}
        <Link
          to="/register"
          className="inline-block px-8 py-4 bg-[#5b3df5] text-white font-semibold text-sm rounded-xl shadow-sm transition-all duration-200 hover:bg-[#4c30d9] hover:shadow-lg hover:shadow-[#5b3df5]/30 active:scale-95 active:bg-[#4c30d9] active:shadow-sm cursor-pointer"
        >
          Create Your Free Account
        </Link>
      </div>
    </section>
  )
}

export default FinalCta
