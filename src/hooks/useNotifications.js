import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

export function useNotifications(habits) {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    const intervals = []

    habits.forEach(habit => {
      if (habit.reminderSettings?.enabled) {
        const { frequency, startTime, endTime } = habit.reminderSettings
        
        // Convert frequency to milliseconds
        const intervalMs = frequency * 60 * 1000 // frequency is in minutes

        const interval = setInterval(() => {
          const now = new Date()
          const currentTime = now.getHours() * 60 + now.getMinutes()
          
          // Parse start and end times
          const [startHour, startMinute] = startTime.split(':').map(Number)
          const [endHour, endMinute] = endTime.split(':').map(Number)
          const startTimeMinutes = startHour * 60 + startMinute
          const endTimeMinutes = endHour * 60 + endMinute
          
          // Check if current time is within reminder window
          if (currentTime >= startTimeMinutes && currentTime <= endTimeMinutes) {
            // Check if habit was completed today
            const today = now.toISOString().split('T')[0]
            const lastCompletedDate = habit.lastCompleted ? 
              new Date(habit.lastCompleted).toISOString().split('T')[0] : null
            
            const completedToday = lastCompletedDate === today
            
            if (!completedToday) {
              const notification = {
                id: uuidv4(),
                habitId: habit.id,
                habitName: habit.name,
                message: generateReminderMessage(habit),
                timestamp: now.toISOString(),
                type: 'reminder'
              }

              setNotifications(prev => [...prev, notification])

              // Show browser notification if permission granted
              if ('Notification' in window && Notification.permission === 'granted') {
                new Notification(`HabitFlow: ${habit.name}`, {
                  body: notification.message,
                  icon: '/favicon.ico',
                  tag: habit.id // Prevents duplicate notifications
                })
              }
            }
          }
        }, intervalMs)

        intervals.push(interval)
      }
    })

    return () => {
      intervals.forEach(interval => clearInterval(interval))
    }
  }, [habits])

  const dismissNotification = (notificationId) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId))
  }

  return {
    notifications,
    dismissNotification
  }
}

function generateReminderMessage(habit) {
  const messages = {
    'Drink Water': [
      "Time to hydrate! Your body needs water to function optimally.",
      "Don't forget to drink water - stay refreshed and energized!",
      "Hydration check! Keep your body happy with some water."
    ],
    'Take a Break': [
      "Time for a movement break! Your body will thank you.",
      "Step away from your screen and stretch those muscles!",
      "Break time! A few minutes of movement boosts productivity."
    ],
    'default': [
      `Time for your ${habit.name} habit!`,
      `Don't forget: ${habit.name}`,
      `Reminder: ${habit.name} - keep up the great work!`
    ]
  }

  const habitMessages = messages[habit.name] || messages.default
  return habitMessages[Math.floor(Math.random() * habitMessages.length)]
}