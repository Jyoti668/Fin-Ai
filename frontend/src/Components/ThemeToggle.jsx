import { FaMoon, FaSun } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 flex items-center justify-center shadow-sm transition-all duration-200 hover:scale-105 hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 cursor-pointer ${className}`}
    >
      {isDark ? (
        <FaSun className="text-amber-400 text-base" />
      ) : (
        <FaMoon className="text-slate-700 text-base" />
      )}
    </button>
  )
}

export default ThemeToggle
