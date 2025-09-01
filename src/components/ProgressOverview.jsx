import React from 'react'
import { format, subDays, parseISO } from 'date-fns'

function ProgressOverview({ habits }) {
  // Generate last 7 days of data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i)
    return format(date, 'yyyy-MM-dd')
  })

  const chartData = last7Days.map(date => {
    const completedHabits = habits.filter(habit => {
      return habit.logs.some(log => {
        const logDate = format(parseISO(log.completedAt), 'yyyy-MM-dd')
        return logDate === date
      })
    }).length

    return {
      date,
      completed: completedHabits,
      total: habits.length,
      percentage: habits.length > 0 ? (completedHabits / habits.length) * 100 : 0
    }
  })

  const maxCompleted = Math.max(...chartData.map(d => d.completed), 1)

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-text-primary mb-6">Weekly Progress</h3>
      
      <div className="flex items-end justify-between space-x-2 h-40">
        {chartData.map((day, index) => (
          <div key={day.date} className="flex flex-col items-center flex-1">
            <div className="w-full bg-gray-100 rounded-t-md relative" style={{ height: '120px' }}>
              <div
                className="w-full bg-gradient-to-t from-accent to-emerald-400 rounded-t-md transition-all duration-500 ease-out"
                style={{
                  height: `${(day.completed / maxCompleted) * 120}px`,
                  minHeight: day.completed > 0 ? '8px' : '0px'
                }}
              />
              
              {/* Completion count */}
              {day.completed > 0 && (
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-white text-xs font-medium">
                  {day.completed}
                </div>
              )}
            </div>
            
            <div className="mt-2 text-center">
              <div className="text-xs text-text-secondary">
                {format(parseISO(`${day.date}T00:00:00`), 'EEE')}
              </div>
              <div className="text-xs text-text-primary font-medium">
                {Math.round(day.percentage)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-text-secondary">
        <span>Last 7 days</span>
        <span>{habits.length} total habits</span>
      </div>
    </div>
  )
}

export default ProgressOverview