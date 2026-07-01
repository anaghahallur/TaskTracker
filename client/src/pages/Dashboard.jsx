import { useState, useEffect, useRef } from 'react'
import { Search, Bell, Plus, Calendar as CalendarIcon, Trash2, CheckSquare, Pencil, MoreVertical } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '../context/AuthContext'
import { useTasks } from '../context/TaskContext'
import TaskModal from '../components/TaskModal'
import DonutChart from '../components/DonutChart'

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, stats, loadDashboardData, updateTask, deleteTask, loading } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('All');
  const [openMenu, setOpenMenu] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const pieData = stats ? [
    { name: 'High', value: stats.priorityBreakdown.high, color: '#ef4444' },
    { name: 'Medium', value: stats.priorityBreakdown.medium, color: '#f59e0b' },
    { name: 'Low', value: stats.priorityBreakdown.low, color: '#10b981' },
  ] : [];

  const statCards = [
    { label: 'Total Tasks', value: stats?.totalTasks || 0, icon: '📋', color: 'text-primary-500', bg: 'bg-primary-50' },
    { label: 'Completed', value: stats?.completedTasks || 0, icon: '✓', color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Pending', value: stats?.pendingTasks || 0, icon: '⏱', color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'In Progress', value: stats?.inProgressTasks || 0, icon: '⚑', color: 'text-blue-500', bg: 'bg-blue-50' },
  ];

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  const toggleTaskStatus = (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    updateTask(task._id, { status: newStatus });
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
    setOpenMenu(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSetStatus = (task, status) => {
    updateTask(task._id, { status });
    setOpenMenu(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
  };

  const completionPercent = stats?.totalTasks > 0
    ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
    : 0;

  if (loading && tasks.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-gray-400 text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <header className="flex flex-col lg:flex-row justify-between lg:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            Welcome back, {user?.name?.split(' ')[0]}! <span className="text-2xl">👋</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">Here's what's happening with your tasks today.</p>
        </div>
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 lg:gap-4 w-full lg:w-auto">
          <div className="relative flex-1 lg:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search tasks..."
              className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-300 w-full lg:w-64 shadow-sm"
            />
          </div>
          <button className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 relative shrink-0">
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary-500 rounded-full border-2 border-white"></span>
          </button>
          <button
            onClick={() => { setEditingTask(null); setIsModalOpen(true); }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 sm:px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-primary-500/30 transition-shadow shrink-0 whitespace-nowrap"
          >
            <Plus size={18} /> <span className="hidden sm:inline">New Task</span>
          </button>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="glass-card p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Task List */}
        <div className="lg:col-span-2 glass-card p-4 sm:p-6 flex flex-col h-full min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              Tasks Overview <span className="text-primary-500">✨</span>
            </h2>
            <div className="flex overflow-x-auto pb-1 -mb-1 bg-gray-100/50 p-1 rounded-lg">
              {['All', 'Pending', 'In Progress', 'Completed'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={clsx(
                    "px-3 sm:px-4 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap",
                    filter === tab ? "bg-white text-primary-600 shadow-sm" : "text-gray-500 hover:text-gray-900"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-2">
            {filteredTasks.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 py-12">
                <CheckSquare size={48} className="opacity-20 mb-3" />
                <p className="text-sm">No tasks found. Create one to get started!</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div key={task._id} className={clsx(
                  "flex items-center justify-between p-4 rounded-xl border transition-all group bg-white relative",
                  task.status === 'Completed' ? 'border-green-100 bg-green-50/30 opacity-75' : 'border-gray-100 hover:border-primary-100 hover:shadow-sm'
                )}>
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      checked={task.status === 'Completed'}
                      onChange={() => toggleTaskStatus(task)}
                      className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                    />
                    <div className={`w-1 h-8 rounded-full ${task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-orange-500' : 'bg-green-500'}`}></div>
                    <span className={clsx("text-sm font-medium transition-colors", task.status === 'Completed' ? 'line-through text-gray-400' : 'text-gray-900 group-hover:text-primary-600')}>
                      {task.title}
                    </span>

                    <span className={clsx(
                      "text-[10px] px-2 py-0.5 rounded-full font-medium ml-2",
                      task.priority === 'High' ? "bg-red-50 text-red-600" : task.priority === 'Medium' ? "bg-orange-50 text-orange-600" : "bg-green-50 text-green-600"
                    )}>
                      {task.priority}
                    </span>

                    {task.status === 'In Progress' && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-medium">
                        In Progress
                      </span>
                    )}

                    {task.tags?.[0] && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-50 text-primary-600 font-medium">
                        {task.tags[0]}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <CalendarIcon size={14} />
                      {formatDate(task.dueDate)}
                    </div>

                    {/* Three-dot menu */}
                    <div className="relative" ref={openMenu === task._id ? menuRef : null}>
                      <button
                        onClick={() => setOpenMenu(openMenu === task._id ? null : task._id)}
                        className="text-gray-300 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                      >
                        <MoreVertical size={16} />
                      </button>

                      {openMenu === task._id && (
                        <div className="absolute right-0 top-8 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                          <button onClick={() => handleEdit(task)} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                            <Pencil size={14} /> Edit Task
                          </button>
                          <button onClick={() => handleSetStatus(task, 'In Progress')} className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 flex items-center gap-2">
                            ⚑ Set In Progress
                          </button>
                          <button onClick={() => handleSetStatus(task, 'Completed')} className="w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50 flex items-center gap-2">
                            ✓ Mark Complete
                          </button>
                          <hr className="my-1 border-gray-100" />
                          <button onClick={() => { deleteTask(task._id); setOpenMenu(null); }} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 text-center text-sm text-gray-500 flex items-center justify-center gap-2 pt-4 border-t border-gray-100">
            <span className="text-primary-500">✨</span> You've completed <strong className="text-gray-900">{stats?.completedTasks || 0}</strong> tasks. Keep it up!
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-6">
          {/* Progress Chart */}
          <div className="glass-card p-6 text-center">
            <h2 className="font-bold text-gray-900 mb-4 text-left">Task Progress</h2>
            <div className="relative w-32 h-32 mx-auto my-4 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="10" />
                <circle
                  cx="50" cy="50" r="45" fill="none" stroke="#6366f1" strokeWidth="10"
                  strokeDasharray="283"
                  strokeDashoffset={stats?.totalTasks > 0 ? 283 - (283 * (stats.completedTasks / stats.totalTasks)) : 283}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-gray-900 leading-none">{completionPercent}%</span>
                <span className="text-[10px] text-gray-500 font-medium">Completed</span>
              </div>
            </div>

            <div className="h-12 w-full mt-2 relative">
              <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0,25 Q10,20 20,25 T40,15 T60,20 T80,10 T100,5" fill="none" stroke="#a5b4fc" strokeWidth="2" strokeLinecap="round"/>
                <path d="M0,25 Q10,20 20,25 T40,15 T60,20 T80,10 T100,5 L100,30 L0,30 Z" fill="url(#gradient)" opacity="0.2"/>
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="glass-card p-6">
            <h2 className="font-bold text-gray-900 mb-4">Upcoming Tasks</h2>
            <div className="flex flex-col gap-4">
              {tasks.filter(t => t.status !== 'Completed').slice(0, 3).map(task => (
                <div key={task._id} className="flex items-start gap-3">
                  <div className={`w-2 h-2 mt-1.5 rounded-full ${task.status === 'In Progress' ? 'bg-primary-500' : 'bg-orange-400'}`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{task.title}</p>
                    <p className={`text-xs font-medium ${task.status === 'In Progress' ? 'text-primary-500' : 'text-orange-500'}`}>{task.status}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{formatDate(task.dueDate)}</p>
                  </div>
                </div>
              ))}
              {tasks.filter(t => t.status !== 'Completed').length === 0 && (
                <p className="text-sm text-gray-400 text-center py-4">No upcoming tasks</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Priority Breakdown - Now with custom DonutChart */}
        <div className="glass-card p-6 flex flex-col">
          <h2 className="font-bold text-gray-900 mb-4">Priority Breakdown</h2>
          <div className="flex-1 flex items-center gap-4">
            <DonutChart data={pieData} size={110} strokeWidth={12} />
            <div className="flex-1 flex flex-col gap-3">
              {pieData.map(item => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-gray-600 font-medium">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                    {item.name}
                  </div>
                  <div className="text-gray-400">{item.value} tasks</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-gray-900">Recent Activity</h2>
          </div>
          <div className="flex flex-col gap-3">
            {tasks.slice(0, 4).map((task, i) => (
              <div key={task._id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3 text-gray-600">
                  <div className={clsx(
                    "w-6 h-6 rounded-md flex items-center justify-center text-[10px]",
                    task.status === 'Completed' ? 'bg-green-50 text-green-500' : task.status === 'In Progress' ? 'bg-blue-50 text-blue-500' : 'bg-orange-50 text-orange-500'
                  )}>
                    {task.status === 'Completed' ? '✓' : task.status === 'In Progress' ? '⚑' : '⊕'}
                  </div>
                  <span className="text-xs truncate max-w-[180px]">{task.title}</span>
                </div>
                <span className={clsx("text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                  task.status === 'Completed' ? 'bg-green-50 text-green-600' : task.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
                )}>{task.status}</span>
              </div>
            ))}
            {tasks.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No recent activity</p>}
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-primary-800 to-indigo-900 text-white p-8 relative overflow-hidden flex flex-col justify-end min-h-[180px]">
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to top, rgba(255,255,255,0.2) 0%, transparent 100%)' }}></div>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-orange-300 rounded-full mix-blend-overlay filter blur-xl"></div>

          <div className="relative z-10">
            <p className="text-4xl text-primary-300 mb-2 font-serif opacity-50">"</p>
            <p className="font-medium text-lg leading-snug mb-3">The secret of getting ahead is getting started.</p>
            <p className="text-xs text-primary-200">– Mark Twain</p>
          </div>
        </div>
      </div>

      <TaskModal isOpen={isModalOpen} onClose={handleCloseModal} editTask={editingTask} />
    </div>
  )
}

export default Dashboard
