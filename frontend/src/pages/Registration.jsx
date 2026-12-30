import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ThemeToggle from '../Components/ThemeToggle'

function Registration() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-[#0b1120] flex items-center justify-center px-6 lg:px-10 py-12 transition-colors duration-200">
      <div className="absolute top-5 right-5 sm:top-6 sm:right-8">
        <ThemeToggle />
      </div>

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Heading & Value Proposition */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-5">
            Build Better Financial Habits Starting Today.
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-base leading-7 max-w-md">
            Create your free account to start monitoring income, expenses,
            budgets, goals and AI-based financial recommendations.
          </p>
        </div>
        {/* Right Column: Clean Registration Card */}
        <div className="bg-white dark:bg-[#111827] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-8 sm:p-10 max-w-md w-full mx-auto">
          {/* Card Header */}
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1.5">
            Create Account
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Start tracking your money smarter with AI assistance.
          </p>
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5"
              >
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#5b3df5] focus:ring-1 focus:ring-[#5b3df5] transition"
              />
            </div>
            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#5b3df5] focus:ring-1 focus:ring-[#5b3df5] transition"
              />
            </div>
            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#5b3df5] focus:ring-1 focus:ring-[#5b3df5] transition"
              />
            </div>
            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
                className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-[#5b3df5] focus:ring-1 focus:ring-[#5b3df5] transition"
              />
            </div>
            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#5b3df5] hover:bg-[#4c30d9] active:bg-[#4329c4] text-white font-semibold text-sm rounded-xl transition cursor-pointer mt-2 shadow-sm"
            >
              Create Account
            </button>
          </form>
          {/* Login Redirect */}
          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-5">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-[#5b3df5] dark:text-indigo-400 font-bold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
export default Registration
