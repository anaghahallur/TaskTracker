import { useState, useEffect, useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'
import { useTasks } from '../context/TaskContext'

const CalendarPage = () => {
  const { tasks, loadDashboardData } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const days = useMemo(() => {
    const arr = [];
    // Fill empty days before month start
    for (let i = 0; i < firstDayOfMonth; i++) {
      arr.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      arr.push(d);
    }
    return arr;
  }, [firstDayOfMonth, daysInMonth]);

  const getTasksForDay = (day) => {
    if (!day) return [];
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter(t => {
      if (!t.dueDate) return false;
      return t.dueDate.startsWith(dateStr);
    });
  };

  const selectedDayTasks = selectedDate ? getTasksForDay(selectedDate) : [];

  const today = new Date();
  const isToday = (day) => day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const statusColor = (s) => {
    if (s === 'Completed') return 'bg-green-500';
    if (s === 'In Progress') return 'bg-blue-500';
    return 'bg-orange-400';
  };

  const formatDate = (d) => {
    if (!d) return '';
    return new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
        <p className="text-sm text-gray-500 mt-1">View your tasks on a calendar</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-2 glass-card p-4 sm:p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">{monthName}</h2>
            <div className="flex items-center gap-2">
              <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-primary-600 hover:bg-primary-50 transition-colors"
              >
                Today
              </button>
              <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="text-center text-xs font-semibold text-gray-400 py-2">{d}</div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, i) => {
              const dayTasks = getTasksForDay(day);
              return (
                <div
                  key={i}
                  onClick={() => day && setSelectedDate(day)}
                  className={clsx(
                    "h-16 sm:h-20 rounded-xl p-1 sm:p-2 text-sm cursor-pointer transition-all border",
                    day ? 'hover:border-primary-200 hover:shadow-sm' : 'cursor-default',
                    isToday(day) ? 'bg-primary-50 border-primary-200' : 'border-transparent',
                    selectedDate === day && day ? 'border-primary-400 bg-primary-50 shadow-sm' : '',
                    !day ? 'bg-transparent' : 'bg-white'
                  )}
                >
                  {day && (
                    <>
                      <span className={clsx(
                        "text-xs font-medium",
                        isToday(day) ? 'text-primary-600' : 'text-gray-700'
                      )}>
                        {day}
                      </span>
                      <div className="flex gap-1 mt-1 flex-wrap">
                        {dayTasks.slice(0, 3).map(t => (
                          <span key={t._id} className={`w-1.5 h-1.5 rounded-full ${statusColor(t.status)}`}></span>
                        ))}
                        {dayTasks.length > 3 && (
                          <span className="text-[9px] text-gray-400">+{dayTasks.length - 3}</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Detail */}
        <div className="glass-card p-6">
          <h2 className="font-bold text-gray-900 mb-4">
            {selectedDate
              ? `Tasks for ${monthName.split(' ')[0]} ${selectedDate}`
              : 'Select a day'
            }
          </h2>

          {selectedDate ? (
            selectedDayTasks.length > 0 ? (
              <div className="flex flex-col gap-3">
                {selectedDayTasks.map(task => (
                  <div key={task._id} className="p-3 rounded-xl border border-gray-100 bg-white">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className={clsx("text-sm font-medium", task.status === 'Completed' ? 'line-through text-gray-400' : 'text-gray-900')}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={clsx("text-[10px] px-2 py-0.5 rounded-full font-medium",
                            task.priority === 'High' ? 'bg-red-50 text-red-600' : task.priority === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                          )}>{task.priority}</span>
                          <span className={clsx("text-[10px] px-2 py-0.5 rounded-full font-medium",
                            task.status === 'Completed' ? 'bg-green-50 text-green-600' : task.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
                          )}>{task.status}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">No tasks on this day</p>
              </div>
            )
          ) : (
            <div className="text-center py-8 text-gray-400">
              <p className="text-sm">Click on a day to see its tasks</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
