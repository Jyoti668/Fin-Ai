import { useState } from 'react'
import Sidebar from './sidebar'
import Topbar from './Topbar'
import MobileMenu from './MobileMenu'

function DashboardLayout({ title, children }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="w-full h-screen bg-[#f8fafc] dark:bg-[#0b1120] overflow-hidden transition-colors duration-200">
      <Sidebar />
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className="lg:ml-[250px] h-screen overflow-y-auto p-4 sm:p-6 lg:p-8">
        <Topbar title={title} setIsOpen={setIsOpen} />
        {children}
      </main>
    </div>
  )
}

export default DashboardLayout
