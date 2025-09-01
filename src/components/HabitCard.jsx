import React, { useState } from 'react'
import { Check, Settings, Trash2, Droplets, Move, Target, Clock } from 'lucide-react'
import ProgressCircle from './ProgressCircle'

function HabitCard({ habit, onComplete, onUpdate, onDelete }) {
  const [showSettings, setShowSettings] = useState(false)

  const today = new Date().toISOString().split('T')[0]
  const lastCompletedDate = habit.lastCompleted ? 
    new Date(habit.lastCompleted).toISOString().split('T')[0] : null
  const isCompletedToday = lastCompletedDate === today

  const getHabitIcon = (name) => {
    if (name.toLowerCase().includes('water') || name.toLowerCase().includes('drink')) {
      return <Droplets className="w-5 h-5" />
    }
    if (name.toLowerCase().includes('break') || name.toLowerCase().includes('move') || name.toLowerCase().includes('stretch')) {
      return <Move className="w-5 h-5" />
    }
    return <Target className="w-5 h-5" />
  }

  const getStreakColor = (streak) => {
    if (streak >= 30) return 'text-purple-600'
    if (streak >= 14) return 'text-indigo-600'
    if (streak >= 7) return 'text-emerald-600'
    if (streak >= 3) return 'text-blue-600'
    return 'text-gray-600'
  }

  const handleComplete = () => {
    if (!isCompletedToday) {
      onComplete(habit.id)
    }
  }

  return (
    <div className="card hover:shadow-lg transition-all duration-200 animate-scale-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            isCompletedToday ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-600'
          }`}>
            {getHabitIcon(habit.name)}
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{habit.name}</h3>
            {habit.description && (
              <p className="text-sm text-text-secondary">{habit.description}</p>
            )}
          </div>
        </div>

        <button
          onClick={() => setShowSettings(!showSettings)}
          className="btn-ghost p-2 h-auto"
          aria-label="Toggle habit settings"
          aria-expanded={showSettings}
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Circle */}
      <div className="flex items-center justify-center mb-4">
        <ProgressCircle 
          progress={isCompletedToday ? 100 : 0}
          size={80}
          strokeWidth={8}
          className="animate-fade-in"
        />
      </div>

      {/* Streak Counter */}
      <div className="text-center mb-4">
        <div className={`text-2xl font-bold ${getStreakColor(habit.streak)}`}>
          {habit.streak}
        </div>
        <div className="text-sm text-text-secondary">day streak</div>
      </div>

      {/* Reminder Info */}
      {habit.reminderSettings?.enabled && (
        <div className="flex items-center justify-center text-sm text-text-secondary mb-4">
          <Clock className="w-4 h-4 mr-1" />
          Every {habit.reminderSettings.frequency}min
        </div>
      )}

      {/* Complete Button */}
      <button
        onClick={handleComplete}
        disabled={isCompletedToday}
        className={`w-full btn transition-all duration-200 ${
          isCompletedToday 
            ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed' 
            : 'btn-primary hover:scale-105'
        }`}
        aria-label={isCompletedToday ? `${habit.name} already completed today` : `Mark ${habit.name} as complete`}
      >
        <Check className="w-4 h-4 mr-2" aria-hidden="true" />
        {isCompletedToday ? 'Completed Today!' : 'Mark Complete'}
      </button>

      {/* Settings Panel */}
      {showSettings && (
        <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
          <button
            onClick={() => onDelete(habit.id)}
            className="w-full btn btn-secondary text-red-600 hover:bg-red-50"
            aria-label={`Delete habit: ${habit.name}`}
          >
            <Trash2 className="w-4 h-4 mr-2" aria-hidden="true" />
            Delete Habit
          </button>
        </div>
      )}
    </div>
  )
}

export default HabitCard
