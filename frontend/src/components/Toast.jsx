import React, { useEffect } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => {
      onClose?.()
    }, duration)
    return () => clearTimeout(timer)
  }, [message, duration, onClose])

  if (!message) return null

  const isSuccess = type === 'success'

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md transition-all duration-300 animate-slide-up border"
      style={{
        backgroundColor: isSuccess ? 'rgba(6, 78, 59, 0.9)' : 'rgba(127, 29, 29, 0.9)',
        borderColor: isSuccess ? 'rgba(52, 211, 153, 0.4)' : 'rgba(248, 113, 113, 0.4)',
        boxShadow: isSuccess
          ? '0 10px 25px -5px rgba(16, 185, 129, 0.3)'
          : '0 10px 25px -5px rgba(239, 68, 68, 0.3)',
      }}
    >
      {isSuccess ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
      ) : (
        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
      )}
      <span className="text-sm font-medium text-white">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors ml-2"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
