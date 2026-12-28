import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6 lg:px-10 py-12">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Column: Heading & Value Proposition */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-5">
            Manage Every Expense With Complete Confidence.
          </h1>
          <p className="text-gray-500 text-base leading-7 max-w-md">
            Access your smart dashboard, track all transactions, view monthly
            reports and get AI-powered saving insights in one place.
          </p>
        </div>
        
        {/* Right Column: Clean White Login Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 sm:p-10 max-w-md w-full mx-auto">
          {/* Card Header */}
          <h2 className="text-2xl font-bold text-gray-900 mb-1.5">
            Welcome Back
          </h2>
          <p className="text-sm text-gray-500 mb-7">
            Login to access your financial dashboard.
          </p>
          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2"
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
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3730a3] focus:ring-1 focus:ring-[#3730a3] transition"
              />
            </div>
            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2"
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
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#3730a3] focus:ring-1 focus:ring-[#3730a3] transition"
              />
            </div>
            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#3730a3] hover:bg-[#312e81] text-white font-semibold text-sm rounded-xl transition cursor-pointer mt-2 shadow-sm"
            >
              Login Account
            </button>
          </form>
          {/* Registration Redirect Link */}
          <p className="text-center text-xs text-gray-500 mt-5">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-[#3730a3] font-bold hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
export default Login