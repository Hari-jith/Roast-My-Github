import React, { useState, useEffect } from 'react'
import { Sparkles, Terminal, ShieldCheck, Flame, ArrowRight, Github } from 'lucide-react'

const SAMPLE_ROASTS = [
  "You have 47 repositories, but 42 of them haven't seen a commit since the Obama administration.",
  "Your commit messages went from 'Refactored state machine architecture' to 'please work' to 'asdf' within 4 hours.",
  "Forking 200 repositories does not qualify as open-source contribution.",
  "Your favorite programming language seems to be whatever was trending on Hacker News last Thursday.",
  "That README has more badges than actual lines of tested code.",
]

export default function LandingPage({ onRoast }) {
  const [username, setUsername] = useState('')
  const [validationError, setValidationError] = useState('')
  const [sampleIndex, setSampleIndex] = useState(0)

  // Cycle through sample roasts every 3s
  useEffect(() => {
    const timer = setInterval(() => {
      setSampleIndex((prev) => (prev + 1) % SAMPLE_ROASTS.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const validate = (value) => {
    const trimmed = value.trim()
    if (!trimmed) {
      return 'Username cannot be empty'
    }
    if (trimmed.length > 39) {
      return 'Username must be 39 characters or fewer'
    }
    // GitHub usernames: alphanumeric with single hyphens, no consecutive hyphens, no leading/trailing hyphens
    const githubUserRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/
    if (!githubUserRegex.test(trimmed)) {
      return 'Username can only contain alphanumeric characters and hyphens (no leading or trailing hyphens)'
    }
    return ''
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const error = validate(username)
    if (error) {
      setValidationError(error)
      return
    }
    setValidationError('')
    onRoast(username.trim())
  }

  const handleChange = (e) => {
    setUsername(e.target.value)
    if (validationError) {
      setValidationError('')
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] bg-mesh-gradient text-slate-100 flex flex-col justify-between relative overflow-hidden">
      {/* Floating background decorative orbs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: '1s' }} />

      {/* Main Container */}
      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12 flex-1 flex flex-col items-center justify-center relative z-10 text-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-medium mb-6 shadow-sm shadow-purple-900/30 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-spin-slow" />
          <span>The Unfiltered GitHub Diagnostic & Roaster</span>
        </div>

        {/* Large Centered Logo */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight mb-4 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
          <span className="inline-block transform hover:scale-125 transition-transform duration-300 cursor-default animate-bounce">
            🔥
          </span>
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent drop-shadow-md">
            Roast My GitHub
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-lg sm:text-2xl text-slate-300 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
          Your GitHub looks fine. Your commit history has other opinions.
        </p>

        {/* Search / Input Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto mb-4" noValidate>
          <div className="relative flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl bg-[#12121a]/80 backdrop-blur-xl border border-purple-900/50 shadow-2xl shadow-purple-950/40 focus-within:border-orange-500/60 transition-all duration-300">
            <div className="relative flex-1 w-full flex items-center pl-3">
              <span className="text-slate-500 font-mono text-base mr-1">@</span>
              <input
                type="text"
                value={username}
                onChange={handleChange}
                placeholder="Enter GitHub username"
                aria-label="GitHub username"
                className="w-full bg-transparent border-none text-white text-base sm:text-lg focus:outline-none placeholder:text-slate-500 py-2.5 font-medium"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-white text-base shadow-lg bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 hover:from-purple-500 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 active:scale-95 glow-purple shrink-0 cursor-pointer"
            >
              <span>Roast Me</span>
              <Flame className="w-4 h-4 fill-orange-200 text-orange-200" />
            </button>
          </div>

          {/* Validation Error Message */}
          {validationError && (
            <p className="mt-2.5 text-sm text-rose-400 font-medium flex items-center justify-center gap-1.5 animate-slide-up">
              <span>⚠️</span> {validationError}
            </p>
          )}
        </form>

        {/* Sample Roast Rotating Glass Card */}
        <div className="w-full max-w-lg mx-auto mt-6 mb-16">
          <div className="p-4 rounded-xl glass-card text-left relative overflow-hidden transition-all duration-500 border border-white/10 hover:border-purple-500/30">
            <div className="flex items-center gap-2 text-xs font-mono text-orange-400 uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
              <span>Sample Roast:</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 italic leading-snug">
              "{SAMPLE_ROASTS[sampleIndex]}"
            </p>
          </div>
        </div>

        {/* How It Works Section */}
        <section className="w-full max-w-3xl mx-auto my-6 text-left">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-500 text-center mb-6">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#12121a]/60 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 hover:translate-y-[-2px] shadow-lg shadow-purple-950/20">
              <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800/40 flex items-center justify-center text-purple-300 mb-4 font-bold text-lg">
                1
              </div>
              <h3 className="font-bold text-white text-base mb-1">Enter Username</h3>
              <p className="text-sm text-slate-400">
                Provide your GitHub handle (or an unsuspecting friend's).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12121a]/60 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 hover:translate-y-[-2px] shadow-lg shadow-purple-950/20">
              <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800/40 flex items-center justify-center text-purple-300 mb-4 font-bold text-lg">
                2
              </div>
              <h3 className="font-bold text-white text-base mb-1">We Analyze</h3>
              <p className="text-sm text-slate-400">
                We inspect abandoned repos, READMEs, commits, & calculate your Chaos Score.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12121a]/60 border border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 hover:translate-y-[-2px] shadow-lg shadow-purple-950/20">
              <div className="w-10 h-10 rounded-xl bg-orange-950/80 border border-orange-800/40 flex items-center justify-center text-orange-400 mb-4 font-bold text-lg">
                3
              </div>
              <h3 className="font-bold text-white text-base mb-1">Get Roasted</h3>
              <p className="text-sm text-slate-400">
                Discover your dev archetype, top roasts, and shareable scorecard.
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500 max-w-md mx-auto">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>Only public GitHub data is analyzed. No private information is accessed.</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-purple-900/20 py-6 px-4 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>GitHub</span>
        </a>
        <span className="hidden sm:inline text-slate-700">•</span>
        <span>Built with brutal honesty & zero corporate mercy</span>
      </footer>
    </div>
  )
}
