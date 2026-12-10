import React, { useState, useEffect } from 'react'

const LOADING_MESSAGES = [
  'Counting abandoned repos...',
  'Reading commit messages from 2am...',
  'Calculating your chaos score...',
  'Judging your README files...',
  'Consulting the GitHub gods...',
  'Inspecting unfinished side projects...',
  'Measuring caffeine-to-commit ratio...',
]

export default function LoadingPage({ username }) {
  const [messageIndex, setMessageIndex] = useState(0)
  const [progress, setProgress] = useState(12)

  // Rotate messages every 2 seconds
  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length)
    }, 2000)

    // Smooth fake progress up to 90%
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return 90
        const step = Math.max(1, Math.floor((90 - prev) / 6))
        return prev + step
      })
    }, 300)

    return () => {
      clearInterval(messageInterval)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0f] bg-mesh-gradient flex flex-col items-center justify-center p-6 relative overflow-hidden select-none">
      {/* Background ambient orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 translate-y-1/2 w-[24rem] h-[24rem] bg-orange-600/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md flex flex-col items-center text-center relative z-10 animate-fade-in">
        {/* Animated Fire Container */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-orange-500/30 rounded-full blur-2xl animate-pulse-glow" />
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-[#12121a] border border-orange-500/30 flex items-center justify-center shadow-2xl shadow-orange-950/50">
            <span className="text-6xl sm:text-7xl transform transition-transform duration-500 animate-bounce">
              🔥
            </span>
          </div>
        </div>

        {/* Username Heading */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
          Analyzing <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">@{username || 'developer'}</span>...
        </h2>

        {/* Dynamic Funny Message */}
        <div className="h-8 flex items-center justify-center mb-8">
          <p
            key={messageIndex}
            className="text-slate-300 font-medium text-sm sm:text-base animate-fade-in italic"
          >
            "{LOADING_MESSAGES[messageIndex]}"
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full bg-[#161622] border border-purple-900/40 rounded-full h-3 p-0.5 shadow-inner overflow-hidden mb-3">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 transition-all duration-300 ease-out glow-orange"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between w-full text-xs font-mono text-slate-500 px-1">
          <span>DEEP_SCAN_IN_PROGRESS</span>
          <span>{progress}%</span>
        </div>
      </div>

      <div className="absolute bottom-6 text-xs text-slate-600 font-mono">
        PREPARING BRUTAL ROAST REPORT • HOLD ONTO YOUR COMMITS
      </div>
    </div>
  )
}
