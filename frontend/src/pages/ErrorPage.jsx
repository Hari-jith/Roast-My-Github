import React from 'react'
import { RotateCcw, AlertTriangle } from 'lucide-react'

export default function ErrorPage({ error, onReset }) {
  const errorMessage = typeof error === 'string' ? error : (error?.message || 'Something went wrong while roasting this profile')
  const status = error?.status

  let emoji = '💥'
  let title = 'Oops! The Roast Failed'
  let helpText = 'Something went wrong on our server. Please try again in a moment.'

  const lower = errorMessage.toLowerCase()
  if (status === 404 || lower.includes('not found') || lower.includes('404')) {
    emoji = '🔍'
    title = 'Developer Not Found'
    helpText = 'Make sure the GitHub username exists, is spelled correctly, and has public activity.'
  } else if (
    status === 429 ||
    status === 403 ||
    lower.includes('rate limit') ||
    lower.includes('secondary rate')
  ) {
    emoji = '⏱️'
    title = 'GitHub Rate Limit Hit'
    helpText = 'GitHub is cooling down from too much scrutiny. Try again in a minute or add a GITHUB_TOKEN to the backend.'
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] bg-mesh-gradient flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg bg-[#12121a]/90 backdrop-blur-xl border border-purple-900/40 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-purple-950/40 text-center relative z-10 animate-slide-up">
        <div className="text-6xl sm:text-7xl mb-6 filter drop-shadow-[0_0_20px_rgba(239,68,68,0.4)] animate-bounce">
          {emoji}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
          {title}
        </h1>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm font-mono mb-4 max-w-full break-words">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span className="truncate">{errorMessage}</span>
        </div>

        <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
          {helpText}
        </p>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white text-base shadow-lg bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] glow-purple w-full sm:w-auto"
        >
          <RotateCcw className="w-4 h-4" />
          Try Again
        </button>
      </div>

      <div className="mt-8 text-xs text-slate-500">
        Roast My GitHub • Brutal truth since today
      </div>
    </div>
  )
}
