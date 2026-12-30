import { Link } from 'react-router-dom'
import ThemeToggle from '../ThemeToggle'

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#111827]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-[#5b3df5]">
          Fin AI
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#features" className="hover:text-[#5b3df5] dark:hover:text-indigo-400 transition">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-[#5b3df5] dark:hover:text-indigo-400 transition">
            How It Work
          </a>
          <a href="#aiadvisor" className="hover:text-[#5b3df5] dark:hover:text-indigo-400 transition">
            AI Advisor
          </a>
          <a href="#reviews" className="hover:text-[#5b3df5] dark:hover:text-indigo-400 transition">
            Reviews
          </a>
        </nav>
        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeToggle />
          <Link
            to="/login"
            className="px-5 py-2 border border-gray-300 bg-white text-gray-800 rounded-xl text-sm font-medium shadow-sm transition-all duration-200 hover:bg-[#4c30d9] hover:border-[#4c30d9] hover:text-white hover:shadow-lg hover:shadow-[#5b3df5]/30 active:scale-95 active:bg-[#4329c4] active:shadow-sm cursor-pointer text-center"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 border border-gray-300 bg-white text-gray-800 rounded-xl text-sm font-medium shadow-sm transition-all duration-200 hover:bg-[#4c30d9] hover:border-[#4c30d9] hover:text-white hover:shadow-lg hover:shadow-[#5b3df5]/30 active:scale-95 active:bg-[#4329c4] active:shadow-sm cursor-pointer text-center"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
