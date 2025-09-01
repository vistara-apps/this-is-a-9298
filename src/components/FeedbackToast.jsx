import React, { useEffect } from 'react'
import { CheckCircle, AlertCircle, X } from 'lucide-react'

/**
 * FeedbackToast component for displaying success and error messages
 * 
 * @param {Object} props - Component props
 * @param {string} props.type - Toast type: 'success' or 'error'
 * @param {string} props.message - Message to display
 * @param {Function} props.onDismiss - Function to call when toast is dismissed
 * @param {number} props.duration - Auto-dismiss duration in ms (default: 3000, 0 to disable)
 */
function FeedbackToast({ type = 'success', message, onDismiss, duration = 3000 }) {
  // Auto-dismiss after duration
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onDismiss()
      }, duration)
      
      return () => clearTimeout(timer)
    }
  }, [duration, onDismiss])

  // Determine toast styles based on type
  const bgColor = type === 'success' ? 'bg-emerald-50' : 'bg-red-50'
  const borderColor = type === 'success' ? 'border-emerald-200' : 'border-red-200'
  const textColor = type === 'success' ? 'text-emerald-800' : 'text-red-800'
  const iconColor = type === 'success' ? 'text-emerald-500' : 'text-red-500'
  
  const Icon = type === 'success' ? CheckCircle : AlertCircle

  return (
    <div 
      className={`fixed bottom-4 right-4 max-w-sm w-full sm:w-auto p-4 rounded-lg shadow-lg border ${bgColor} ${borderColor} animate-slide-up`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start">
        <div className={`flex-shrink-0 ${iconColor}`}>
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        
        <div className="ml-3 flex-1">
          <p className={`text-sm font-medium ${textColor}`}>
            {message}
          </p>
        </div>
        
        <button
          onClick={onDismiss}
          className={`ml-4 flex-shrink-0 inline-flex ${textColor} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent`}
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default FeedbackToast

