import React, { useState, useEffect } from 'react'
import { Bell, Plus, Settings, Trophy, Target, Droplets, Move } from 'lucide-react'
import Dashboard from './components/Dashboard'
import HabitCreator from './components/HabitCreator'
import SettingsPanel from './components/SettingsPanel'
import NotificationSystem from './components/NotificationSystem'
import FeedbackToast from './components/FeedbackToast'
import OnboardingModal from './components/OnboardingModal'
import { useHabits } from './hooks/useHabits'
import { useNotifications } from './hooks/useNotifications'
import { useOnboarding } from './hooks/useOnboarding'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [showHabitCreator, setShowHabitCreator] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const { showOnboarding, completeOnboarding } = useOnboarding()
  
  // Wrap habit functions to show feedback
  const { habits, addHabit: originalAddHabit, completeHabit: originalCompleteHabit, 
          updateHabit: originalUpdateHabit, deleteHabit: originalDeleteHabit } = useHabits()
  const { notifications, dismissNotification } = useNotifications(habits)
  
  // Helper function to show feedback toast
  const showFeedback = (type, message) => {
    setFeedback({ type, message })
  }
  
  // Enhanced habit functions with feedback
  const addHabit = (habitData) => {
    originalAddHabit(habitData)
    showFeedback('success', `New habit "${habitData.name}" created!`)
  }
  
  // Create a sample habit for onboarding
  const createSampleHabit = () => {
    const sampleHabit = {
      name: 'Drink Water',
      description: 'Stay hydrated throughout the day',
      reminderSettings: {
        enabled: true,
        frequency: 60,
        startTime: '09:00',
        endTime: '18:00'
      }
    }
    addHabit(sampleHabit)
  }
  
  const completeHabit = (habitId) => {
    originalCompleteHabit(habitId)
    const habit = habits.find(h => h.id === habitId)
    showFeedback('success', `${habit?.name || 'Habit'} completed! Keep it up!`)
  }
  
  const updateHabit = (habitId, updates) => {
    originalUpdateHabit(habitId, updates)
    showFeedback('success', 'Habit updated successfully')
  }
  
  const deleteHabit = (habitId) => {
    const habit = habits.find(h => h.id === habitId)
    originalDeleteHabit(habitId)
    showFeedback('success', `${habit?.name || 'Habit'} deleted`)
  }

  // Request notification permission on first load
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-6 sm:mb-8">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-accent to-emerald-400 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">HabitFlow</h1>
              <p className="text-indigo-200 text-xs sm:text-sm">Effortless healthy habits</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={() => setShowHabitCreator(true)}
              className="btn-primary bg-accent hover:bg-accent/90 text-white"
              aria-label="Create new habit"
            >
              <Plus className="w-4 h-4 mr-2" aria-hidden="true" />
              Add Habit
            </button>
            
            <button
              onClick={() => setShowSettings(true)}
              className="btn-ghost text-white hover:bg-white/10"
              aria-label="Open settings"
            >
              <Settings className="w-5 h-5" aria-hidden="true" />
            </button>
            
            <div className="relative">
              <button 
                className="btn-ghost text-white hover:bg-white/10 relative"
                aria-label={`Notifications ${notifications.length > 0 ? `(${notifications.length} unread)` : '(none)'}`}
              >
                <Bell className="w-5 h-5" aria-hidden="true" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs" aria-hidden="true"></span>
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
        
        {/* Feedback Toast */}
        {feedback && (
          <FeedbackToast
            type={feedback.type}
            message={feedback.message}
            onDismiss={() => setFeedback(null)}
          />
        )}
        
        {/* Onboarding Modal */}
        {showOnboarding && (
          <OnboardingModal
            onClose={completeOnboarding}
            onCreateSampleHabit={createSampleHabit}
          />
        )}
      </div>
    </div>
  )
}

export default App
