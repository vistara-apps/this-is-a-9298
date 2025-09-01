import { useState, useEffect } from 'react'

const STORAGE_KEY = 'habitflow_onboarded'

export function useOnboarding() {
  const [showOnboarding, setShowOnboarding] = useState(false)
  
  // Check if user has completed onboarding
  useEffect(() => {
    const hasOnboarded = localStorage.getItem(STORAGE_KEY) === 'true'
    if (!hasOnboarded) {
      setShowOnboarding(true)
    }
  }, [])
  
  // Mark onboarding as complete
  const completeOnboarding = () => {
    localStorage.setItem(STORAGE_KEY, 'true')
    setShowOnboarding(false)
  }
  
  return {
    showOnboarding,
    completeOnboarding
  }
}

