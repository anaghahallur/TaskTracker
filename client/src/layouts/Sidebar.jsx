import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  BarChart2,
  Tags,
  Settings,
  Moon,
  Sun,
  LogOut,
  X
} from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useEffect } from 'react'

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'My Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Analytics', path: '/analytics', icon: BarChart2 },
    { name: 'Tags', path: '/tags', icon: Tags },
    { name: 'Settings', path: '/settings', icon: Settings },
  ]

  // Close sidebar on route change on mobile
  useEffect(() => {
    setIsOpen(false);
  }, [window.location.pathname, setIsOpen]);

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={clsx(
        "bg-[#0a0618] text-white flex flex-col h-full md:rounded-r-3xl md:relative overflow-hidden shrink-0 w-64",
        "fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* Decorative Blob */}
        <div className="absolute top-1/2 -left-10 w-32 h-32 bg-primary-600 rounded-full mix-blend-screen filter blur-[50px] opacity-20 pointer-events-none"></div>

        <div className="p-6 pt-8">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center font-bold text-lg">
                <CheckSquare size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">TaskTracker</h1>
                <p className="text-[10px] text-gray-400">Plan. Track. Achieve.</p>
              </div>
            </div>
            
            {/* Mobile Close Button */}
            <button 
              onClick={() => setIsOpen(false)} 
              className="md:hidden text-gray-400 hover:text-white p-1"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  clsx(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                    isActive
                      ? "bg-white/10 text-white shadow-[inset_4px_0_0_0_#818cf8]"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  )
                }
              >
                <item.icon size={18} />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 flex flex-col gap-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 w-full">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || 'User'}&backgroundColor=b6e3f4`}
                alt="User"
                className="w-10 h-10 rounded-full border border-white/20"
              />
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold flex items-center gap-1 truncate text-white">
                  {user?.name || 'User'} <span className="text-blue-400 text-xs">✔</span>
                </p>
                <p className="text-xs text-gray-400 truncate">{user?.email || 'email@example.com'}</p>
              </div>
              <button onClick={logout} className="text-gray-400 hover:text-red-400 transition-colors p-1" title="Logout">
                <LogOut size={16} />
              </button>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className="flex items-center justify-between pt-4 border-t border-white/10 cursor-pointer w-full"
          >
            <div className="flex items-center gap-2 text-sm text-gray-400">
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </div>
            <div className={clsx("w-10 h-5 rounded-full relative transition-colors duration-300", isDark ? 'bg-primary-500' : 'bg-white/20')}>
              <div className={clsx("w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all duration-300", isDark ? 'left-[22px]' : 'left-0.5')}></div>
            </div>
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
