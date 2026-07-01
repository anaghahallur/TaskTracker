import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import clsx from 'clsx'
import { useTheme } from '../context/ThemeContext'
import { Menu } from 'lucide-react'

const MainLayout = () => {
  const { isDark } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className={clsx("flex h-screen overflow-hidden transition-colors duration-300 relative", isDark ? 'bg-[#0f172a]' : 'bg-[#f8f9fa]')}>
      
      {/* Mobile Header */}
      <div className={clsx(
        "md:hidden absolute top-0 left-0 right-0 h-16 z-20 flex items-center px-4 border-b transition-colors duration-300",
        isDark ? 'bg-[#1e293b] border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'
      )}>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className={clsx("p-2 rounded-lg hover:bg-gray-100 transition-colors", isDark && "hover:bg-gray-800")}
        >
          <Menu size={24} />
        </button>
        <span className="font-bold text-lg ml-3">TaskTracker</span>
      </div>

      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />
      
      <main className={clsx(
        "flex-1 overflow-y-auto px-4 sm:px-8 py-6 transition-colors duration-300 md:pt-6 pt-20", 
        isDark ? 'bg-[#0f172a]' : 'bg-[#f8f9fa]'
      )}>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
