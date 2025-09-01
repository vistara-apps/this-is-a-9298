import React from 'react'
import HabitCard from './HabitCard'
import ProgressOverview from './ProgressOverview'
import { Trophy, Target, TrendingUp } from 'lucide-react'

function Dashboard({ habits, onCompleteHabit, onUpdateHabit, onDeleteHabit }) {
  const today = new Date().toISOString().split('T')[0]
  const completedToday = habits.filter(habit => {
    if (!habit.lastCompleted) return false
    const lastCompletedDate = new Date(habit.lastCompleted).toISOString().split('T')[0]
    return lastCompletedDate === today
  }).length

  const totalStreak = habits.reduce((sum, habit) => sum + habit.streak, 0)
  const averageStreak = habits.length > 0 ? Math.round(totalStreak / habits.length) : 0

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        <div className="card bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium">Today's Progress</p>
              <p className="text-2xl md:text-3xl font-bold">{completedToday}/{habits.length}</p>
            </div>
            <Target className="w-6 h-6 md:w-8 md:h-8 text-emerald-200" aria-hidden="true" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-purple-500 to-indigo-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Total Streak</p>
              <p className="text-2xl md:text-3xl font-bold">{totalStreak}</p>
            </div>
            <Trophy className="w-6 h-6 md:w-8 md:h-8 text-purple-200" aria-hidden="true" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-orange-500 to-red-600 text-white border-0 sm:col-span-2 md:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">Average Streak</p>
              <p className="text-2xl md:text-3xl font-bold">{averageStreak}</p>
            </div>
            <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-orange-200" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Progress Overview Chart */}
      <ProgressOverview habits={habits} />

      {/* Habits Grid */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-6">Your Habits</h2>
        
        {habits.length === 0 ? (
          <div className="card text-center py-12">
            <Target className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No habits yet</h3>
            <p className="text-text-secondary mb-4">Create your first habit to get started with HabitFlow</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {habits.map(habit => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onComplete={onCompleteHabit}
                onUpdate={onUpdateHabit}
                onDelete={onDeleteHabit}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
