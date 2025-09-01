import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEY = 'habitflow_habits'

export function useHabits() {
  const [habits, setHabits] = useState([])

  // Load habits from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsedHabits = JSON.parse(stored)
        setHabits(parsedHabits)
      } catch (error) {
        console.error('Failed to parse stored habits:', error)
      }
    }
  }, [])

  // Save habits to localStorage whenever habits change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  const addHabit = (habitData) => {
    const newHabit = {
      id: uuidv4(),
      ...habitData,
      createdAt: new Date().toISOString(),
      streak: 0,
      lastCompleted: null,
      logs: []
    }
    setHabits(prev => [...prev, newHabit])
  }

  const completeHabit = (habitId) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const now = new Date()
        const today = now.toISOString().split('T')[0]
        const lastCompletedDate = habit.lastCompleted ? 
          new Date(habit.lastCompleted).toISOString().split('T')[0] : null

        // Check if already completed today
        const alreadyCompletedToday = lastCompletedDate === today

        if (alreadyCompletedToday) return habit

        // Calculate new streak
        let newStreak = habit.streak
        if (lastCompletedDate) {
          const yesterday = new Date(now)
          yesterday.setDate(yesterday.getDate() - 1)
          const yesterdayStr = yesterday.toISOString().split('T')[0]
          
          if (lastCompletedDate === yesterdayStr) {
            newStreak += 1
          } else {
            newStreak = 1
          }
        } else {
          newStreak = 1
        }

        // Add log entry
        const newLog = {
          id: uuidv4(),
          completedAt: now.toISOString(),
          notes: ''
        }

        return {
          ...habit,
          streak: newStreak,
          lastCompleted: now.toISOString(),
          logs: [...habit.logs, newLog]
        }
      }
      return habit
    }))
  }

  const updateHabit = (habitId, updates) => {
    setHabits(prev => prev.map(habit => 
      habit.id === habitId ? { ...habit, ...updates } : habit
    ))
  }

  const deleteHabit = (habitId) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId))
  }

  return {
    habits,
    addHabit,
    completeHabit,
    updateHabit,
    deleteHabit
  }
}