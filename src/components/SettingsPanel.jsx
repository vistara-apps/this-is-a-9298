import React, { useState } from 'react'
import { X, Bell, Clock, Palette, Crown } from 'lucide-react'

function SettingsPanel({ onClose }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    Notification.permission === 'granted'
  )

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission()
      setNotificationsEnabled(permission === 'granted')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-2 sm:p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-text-primary">Settings</h2>
            <button
              onClick={onClose}
              className="btn-ghost p-2 h-auto"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Notifications */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Bell className="w-4 h-4 text-text-secondary" />
                <h3 className="text-sm font-medium text-text-primary">Notifications</h3>
              </div>
              
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">Browser notifications</span>
                  <input
                    type="checkbox"
                    checked={notificationsEnabled}
                    onChange={requestNotificationPermission}
                    className="rounded border-gray-300"
                  />
                </label>
                
                <p className="text-xs text-text-secondary">
                  Get reminders even when HabitFlow isn't open
                </p>
              </div>
            </div>

            {/* Pro Features Preview */}
            <div className="border-t pt-6">
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="w-4 h-4 text-yellow-500" />
                <h3 className="text-sm font-medium text-text-primary">Pro Features</h3>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                  Coming Soon
                </span>
              </div>
              
              <div className="space-y-3 opacity-60">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">Advanced reminder logic</span>
                  <div className="w-8 h-4 bg-gray-200 rounded-full"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">Workflow integration</span>
                  <div className="w-8 h-4 bg-gray-200 rounded-full"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">Advanced analytics</span>
                  <div className="w-8 h-4 bg-gray-200 rounded-full"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">Custom reminder themes</span>
                  <div className="w-8 h-4 bg-gray-200 rounded-full"></div>
                </div>
              </div>

              <div className="mt-4 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800 font-medium mb-1">Upgrade to Pro</p>
                <p className="text-xs text-yellow-700">
                  Unlock advanced customization and analytics for $5/month
                </p>
              </div>
            </div>

            {/* App Info */}
            <div className="border-t pt-6">
              <h3 className="text-sm font-medium text-text-primary mb-3">About</h3>
              <div className="space-y-2 text-sm text-text-secondary">
                <p>HabitFlow v1.0.0</p>
                <p>Effortless healthy habits, powered by smart nudges</p>
              </div>
            </div>
          </div>

          {/* Close Button */}
          <div className="mt-6 pt-4 border-t">
            <button
              onClick={onClose}
              className="btn-primary w-full"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel
