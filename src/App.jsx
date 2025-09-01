import React, { useState, useEffect } from 'react'
import { Bell, Plus, Settings, Trophy, Target, Droplets, Move } from 'lucide-react'
import Dashboard from './components/Dashboard'
import HabitCreator from './components/HabitCreator'
import SettingsPanel from './components/SettingsPanel'
import NotificationSystem from './components/NotificationSystem'
import { useHabits } from './hooks/useHabits'
import { useNotifications } from './hooks/useNotifications'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [showHabitCreator, setShowHabitCreator] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  
  const { habits, addHabit, completeHabit, updateHabit, deleteHabit } = useHabits()
  const { notifications, dismissNotification } = useNotifications(habits)

  // Request notification permission on first load
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-accent to-emerald-400 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">HabitFlow</h1>
              <p className="text-indigo-200 text-sm">Effortless healthy habits</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowHabitCreator(true)}
              className="btn-primary bg-accent hover:bg-accent/90 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Habit
            </button>
            
            <button
              onClick={() => setShowSettings(true)}
              className="btn-ghost text-white hover:bg-white/10"
            >
              <Settings className="w-5 h-5" />
            </button>
            
            <div className="relative">
              <button className="btn-ghost text-white hover:bg-white/10 relative">
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="animate-fade-in">
          <Dashboard 
            habits={habits}
            onCompleteHabit={completeHabit}
            onUpdateHabit={updateHabit}
            onDeleteHabit={deleteHabit}
          />
        </main>

        {/* Modals */}
        {showHabitCreator && (
          <HabitCreator
            onSave={addHabit}
            onClose={() => setShowHabitCreator(false)}
          />
        )}

        {showSettings && (
          <SettingsPanel
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* Notification System */}
        <NotificationSystem
          notifications={notifications}
          onDismiss={dismissNotification}
          onComplete={completeHabit}
        />
      </div>
    </div>
  )
}

export default App