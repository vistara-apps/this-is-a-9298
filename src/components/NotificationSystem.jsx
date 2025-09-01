import React from 'react'
import { X, Check, Bell } from 'lucide-react'

function NotificationSystem({ notifications, onDismiss, onComplete }) {
  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 space-y-2 z-50 max-w-sm">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 animate-slide-up"
        >
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Bell className="w-4 h-4 text-accent" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-text-primary">
                {notification.habitName}
              </h4>
              <p className="text-sm text-text-secondary mt-1">
                {notification.message}
              </p>
              
              <div className="flex items-center space-x-2 mt-3">
                <button
                  onClick={() => {
                    onComplete(notification.habitId)
                    onDismiss(notification.id)
                  }}
                  className="btn-primary text-xs px-3 py-1 h-auto"
                  aria-label={`Mark ${notification.habitName} as complete`}
                >
                  <Check className="w-3 h-3 mr-1" aria-hidden="true" />
                  Done
                </button>
                
                <button
                  onClick={() => onDismiss(notification.id)}
                  className="btn-ghost text-xs px-3 py-1 h-auto"
                  aria-label={`Dismiss ${notification.habitName} notification for now`}
                >
                  Later
                </button>
              </div>
            </div>
            
            <button
              onClick={() => onDismiss(notification.id)}
              className="btn-ghost p-1 h-auto flex-shrink-0"
              aria-label={`Close ${notification.habitName} notification`}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default NotificationSystem
