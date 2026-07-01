import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import clsx from 'clsx'
import { useTheme } from '../context/ThemeContext'

const MainLayout = () => {
  const { isDark } = useTheme();

  return (
    <div className={clsx("flex h-screen overflow-hidden transition-colors duration-300", isDark ? 'bg-[#0f172a]' : 'bg-[#f8f9fa]')}>
      <Sidebar />
      <main className={clsx("flex-1 overflow-y-auto px-8 py-6 transition-colors duration-300", isDark ? 'bg-[#0f172a]' : 'bg-[#f8f9fa]')}>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
