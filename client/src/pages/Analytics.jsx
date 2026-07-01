import { useEffect, useMemo } from 'react'
import { useTasks } from '../context/TaskContext'
import DonutChart from '../components/DonutChart'
import clsx from 'clsx'

const Analytics = () => {
  const { tasks, stats, loadDashboardData } = useTasks();

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const priorityData = stats ? [
    { name: 'High', value: stats.priorityBreakdown.high, color: '#ef4444' },
    { name: 'Medium', value: stats.priorityBreakdown.medium, color: '#f59e0b' },
    { name: 'Low', value: stats.priorityBreakdown.low, color: '#10b981' },
  ] : [];

  const statusData = [
    { name: 'Completed', value: stats?.completedTasks || 0, color: '#10b981' },
    { name: 'In Progress', value: stats?.inProgressTasks || 0, color: '#6366f1' },
    { name: 'Pending', value: stats?.pendingTasks || 0, color: '#f59e0b' },
  ];

  // Compute tasks completed per day of the week
  const weeklyData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const counts = [0, 0, 0, 0, 0, 0, 0];
    tasks.forEach(t => {
      if (t.status === 'Completed' && t.updatedAt) {
        const day = new Date(t.updatedAt).getDay();
        counts[day]++;
      }
    });
    const max = Math.max(...counts, 1);
    return days.map((d, i) => ({ day: d, count: counts[i], percent: (counts[i] / max) * 100 }));
  }, [tasks]);

  const completionPercent = stats?.totalTasks > 0
    ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
    : 0;

  // Streak counter: consecutive days with at least one completed task ending today
  const streak = useMemo(() => {
    const completed = tasks.filter(t => t.status === 'Completed' && t.updatedAt);
    const daySet = new Set();
    completed.forEach(t => {
      daySet.add(new Date(t.updatedAt).toDateString());
    });
    let count = 0;
    const d = new Date();
    while (daySet.has(d.toDateString())) {
      count++;
      d.setDate(d.getDate() - 1);
    }
    return count;
  }, [tasks]);

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Track your productivity and task statistics</p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
        <div className="glass-card p-4 sm:p-5 text-center">
          <p className="text-gray-500 text-sm font-medium mb-2">Total Tasks</p>
          <p className="text-3xl font-bold text-gray-900">{stats?.totalTasks || 0}</p>
        </div>
        <div className="glass-card p-5 text-center">
          <p className="text-gray-500 text-sm font-medium mb-2">Completion Rate</p>
          <p className="text-3xl font-bold text-primary-600">{completionPercent}%</p>
        </div>
        <div className="glass-card p-5 text-center">
          <p className="text-gray-500 text-sm font-medium mb-2">🔥 Streak</p>
          <p className="text-3xl font-bold text-orange-500">{streak} day{streak !== 1 ? 's' : ''}</p>
        </div>
        <div className="glass-card p-5 text-center">
          <p className="text-gray-500 text-sm font-medium mb-2">In Progress</p>
          <p className="text-3xl font-bold text-blue-600">{stats?.inProgressTasks || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {/* Priority Breakdown */}
        <div className="glass-card p-6">
          <h2 className="font-bold text-gray-900 mb-6">Priority Breakdown</h2>
          <div className="flex flex-col items-center gap-4">
            <DonutChart data={priorityData} size={140} strokeWidth={16} />
            <div className="w-full flex flex-col gap-3 mt-2">
              {priorityData.map(item => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600 font-medium">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                    {item.name}
                  </div>
                  <div className="text-gray-500 font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="glass-card p-6">
          <h2 className="font-bold text-gray-900 mb-6">Status Breakdown</h2>
          <div className="flex flex-col items-center gap-4">
            <DonutChart data={statusData} size={140} strokeWidth={16} />
            <div className="w-full flex flex-col gap-3 mt-2">
              {statusData.map(item => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600 font-medium">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                    {item.name}
                  </div>
                  <div className="text-gray-500 font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="glass-card p-6">
          <h2 className="font-bold text-gray-900 mb-6">Weekly Activity</h2>
          <div className="flex items-end justify-between gap-2 h-40 px-2">
            {weeklyData.map(d => (
              <div key={d.day} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full flex flex-col items-center justify-end h-28">
                  <span className="text-[10px] text-gray-500 font-medium mb-1">{d.count}</span>
                  <div
                    className="w-6 rounded-t-md bg-gradient-to-t from-primary-500 to-primary-400 transition-all duration-500"
                    style={{ height: `${Math.max(d.percent, 4)}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Task Completion Timeline */}
      <div className="glass-card p-6">
        <h2 className="font-bold text-gray-900 mb-6">Recent Completions</h2>
        <div className="flex flex-col gap-3">
          {tasks.filter(t => t.status === 'Completed').slice(0, 6).map(task => (
            <div key={task._id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-white">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-md bg-green-50 text-green-500 flex items-center justify-center text-[10px]">✓</div>
                <span className="text-sm font-medium text-gray-700 line-through">{task.title}</span>
              </div>
              <span className="text-xs text-gray-400">
                {task.updatedAt ? new Date(task.updatedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : ''}
              </span>
            </div>
          ))}
          {tasks.filter(t => t.status === 'Completed').length === 0 && (
            <p className="text-sm text-gray-400 text-center py-8">No completed tasks yet. Keep going!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
