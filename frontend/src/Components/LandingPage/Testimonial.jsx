import React from 'react'
import { FaUserCircle } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Rahul Sharma',
    quote:
      'This app showed me exactly where my salary was disappearing every month. AI insights are genuinely practical.',
  },
  {
    name: 'Sneha Verma',
    quote:
      'Everything from transactions to reports and savings planning stays organized. The dashboard is very easy to use.',
  },
  {
    name: 'Aman Gupta',
    quote:
      'AI chat advisor and budget suggestions made this much more useful than normal expense trackers.',
  },
]

function Testimonial() {
  return (
    <section id="reviews" className="max-w-7xl mx-auto px-6 lg:px-10 pb-20 scroll-mt-24">
      {/* Centered Section Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Loved By Users Building Better Financial Discipline
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto leading-8 text-base">
          A smarter experience than spreadsheets, notebooks or traditional trackers.
        </p>
      </div>
      
      {/* 3-Column Testimonial Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-200 flex flex-col justify-between"
          >
            {/* Quote */}
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              "{item.quote}"
            </p>
            {/* User Profile */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
              <div className="w-10 h-10 rounded-full bg-[#f4f1ff] text-[#5b3df5] flex items-center justify-center text-2xl flex-shrink-0">
                <FaUserCircle />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                  {item.name}
                </h4>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Testimonial