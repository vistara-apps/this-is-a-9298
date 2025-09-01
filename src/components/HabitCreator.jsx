import React, { useState } from 'react'
import { X, Droplets, Move, Target, Clock, Bell } from 'lucide-react'

function HabitCreator({ onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    reminderSettings: {
      enabled: true,
      frequency: 120, // minutes
      startTime: '09:00',
      endTime: '18:00'
    }
  })

  const presetHabits = [
    {
      name: 'Drink Water',
      description: 'Stay hydrated throughout the day',
      icon: <Droplets className="w-5 h-5" />,
      reminderSettings: {
        enabled: true,
        frequency: 60,
        startTime: '08:00',
        endTime: '20:00'
      }
    },
    {
      name: 'Take a Break',
      description: 'Step away and move your body',
      icon: <Move className="w-5 h-5" />,
      reminderSettings: {
        enabled: true,
        frequency: 120,
        startTime: '09:00',
        endTime: '17:00'
      }
    },
    {
      name: 'Stretch',
      description: 'Quick stretching exercises',
      icon: <Move className="w-5 h-5" />,
      reminderSettings: {
        enabled: true,
        frequency: 180,
        startTime: '10:00',
        endTime: '16:00'
      }
    }
  ]

  const handlePresetSelect = (preset) => {
    setFormData({
      name: preset.name,
      description: preset.description,
      reminderSettings: { ...preset.reminderSettings }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name.trim()) {
      onSave(formData)
      onClose()
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleReminderChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      reminderSettings: {
        ...prev.reminderSettings,
        [field]: value
      }
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-2 sm:p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Create New Habit</h2>
            <button
              onClick={onClose}
              className="btn-ghost p-2 h-auto"
              aria-label="Close habit creator"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Preset Habits */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-text-primary mb-3">Quick Start</h3>
            <div className="grid grid-cols-1 gap-2">
              {presetHabits.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => handlePresetSelect(preset)}
                  className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-left transition-colors"
                  aria-label={`Use preset: ${preset.name} - ${preset.description}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center" aria-hidden="true">
                      {preset.icon}
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">{preset.name}</div>
                      <div className="text-sm text-text-secondary">{preset.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Habit Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Habit Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="input w-full"
                placeholder="e.g., Drink Water, Exercise, Read..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="input w-full h-20 resize-none"
                placeholder="Optional description..."
              />
            </div>

            {/* Reminder Settings */}
            <div className="border-t pt-4">
              <div className="flex items-center space-x-2 mb-4">
                <Bell className="w-4 h-4 text-text-secondary" />
                <h3 className="text-sm font-medium text-text-primary">Smart Reminders</h3>
              </div>

              <div className="space-y-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.reminderSettings.enabled}
                    onChange={(e) => handleReminderChange('enabled', e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm text-text-primary">Enable reminders</span>
                </label>

                {formData.reminderSettings.enabled && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Remind me every
                      </label>
                      <select
                        value={formData.reminderSettings.frequency}
                        onChange={(e) => handleReminderChange('frequency', parseInt(e.target.value))}
                        className="input w-full"
                      >
                        <option value={30}>30 minutes</option>
                        <option value={60}>1 hour</option>
                        <option value={120}>2 hours</option>
                        <option value={180}>3 hours</option>
                        <option value={240}>4 hours</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Start time
                        </label>
                        <input
                          type="time"
                          value={formData.reminderSettings.startTime}
                          onChange={(e) => handleReminderChange('startTime', e.target.value)}
                          className="input w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          End time
                        </label>
                        <input
                          type="time"
                          value={formData.reminderSettings.endTime}
                          onChange={(e) => handleReminderChange('endTime', e.target.value)}
                          className="input w-full"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                Create Habit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default HabitCreator
