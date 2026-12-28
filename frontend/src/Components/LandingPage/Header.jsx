import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className='sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100'>
      <div className='max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between'>
        <Link to="/" className='text-2xl font-bold text-[#5b3df5]'>Fin AI</Link>
        <nav className='hidden md:flex items-center gap-8 text-sm font-medium text-gray-700'>
          <a href="#features" className='hover:text-[#5b3df5] transition'>Features</a>
          <a href="#how-it-works" className='hover:text-[#5b3df5] transition'>How It Work</a>
          <a href="#aiadvisor" className='hover:text-[#5b3df5] transition'>AI Advisor</a>
          <a href="#reviews" className='hover:text-[#5b3df5] transition'>Reviews</a>
        </nav>
        <div className='flex items-center gap-4 sm:gap-6'>
          <Link
            to="/login"
            className='px-5 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 transition cursor-pointer text-center'
          >
            Login
          </Link>
          <Link
            to="/register"
            className='px-5 py-2 border border-transparent bg-[#5b3df5] text-white rounded-xl text-sm font-medium hover:bg-[#4c31db] transition cursor-pointer text-center'
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
