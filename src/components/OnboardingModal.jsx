import React, { useState } from 'react'
import { X, Target, Bell, CheckCircle, Calendar } from 'lucide-react'

function OnboardingModal({ onClose, onCreateSampleHabit }) {
  const [currentStep, setCurrentStep] = useState(0)
  
  const steps = [
    {
      title: 'Welcome to HabitFlow!',
      description: 'Your personal habit tracking assistant that helps you build healthy routines with smart reminders.',
      icon: <Target className="w-12 h-12 text-accent" aria-hidden="true" />,
    },
    {
      title: 'Track Your Progress',
      description: 'Create habits, mark them complete, and watch your streaks grow. Consistency is key to building lasting habits.',
      icon: <CheckCircle className="w-12 h-12 text-accent" aria-hidden="true" />,
    },
    {
      title: 'Smart Reminders',
      description: 'Get timely notifications to help you remember your habits. Customize when and how often you want to be reminded.',
      icon: <Bell className="w-12 h-12 text-accent" aria-hidden="true" />,
    },
    {
      title: 'Ready to Start?',
      description: 'Would you like to create a sample habit to get started, or create your own?',
      icon: <Calendar className="w-12 h-12 text-accent" aria-hidden="true" />,
      isLast: true,
    }
  ]
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onClose()
    }
  }
  
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }
  
  const handleCreateSample = () => {
    onCreateSampleHabit()
    onClose()
  }
  
  const currentStepData = steps[currentStep]
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-2 sm:p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">
              {currentStepData.title}
            </h2>
            <button
              onClick={onClose}
              className="btn-ghost p-2 h-auto"
              aria-label="Close onboarding"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          
          {/* Content */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              {currentStepData.icon}
            </div>
            <p className="text-text-secondary mb-6">
              {currentStepData.description}
            </p>
            
            {/* Step indicators */}
            <div className="flex justify-center space-x-2 mb-6">
              {steps.map((_, index) => (
                <div 
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentStep ? 'bg-accent' : 'bg-gray-200'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
          
          {/* Actions */}
          <div className={`flex ${currentStepData.isLast ? 'flex-col space-y-3' : 'space-x-3'}`}>
            {currentStep > 0 && !currentStepData.isLast && (
              <button
                onClick={handleBack}
                className="btn-secondary flex-1"
              >
                Back
              </button>
            )}
            
            {!currentStepData.isLast && (
              <button
                onClick={handleNext}
                className="btn-primary flex-1"
              >
                Next
              </button>
            )}
            
            {currentStepData.isLast && (
              <>
                <button
                  onClick={handleCreateSample}
                  className="btn-primary w-full"
                >
                  Create Sample Habit
                </button>
                <button
                  onClick={onClose}
                  className="btn-secondary w-full"
                >
                  I'll Create My Own
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnboardingModal

