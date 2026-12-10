import React, { useState } from 'react'
import { RotateCcw, Flame } from 'lucide-react'
import ProfileCard from '../components/ProfileCard'
import ChaosScoreCard from '../components/ChaosScoreCard'
import ArchetypeCard from '../components/ArchetypeCard'
import RoastSection from '../components/RoastSection'
import LanguageChart from '../components/LanguageChart'
import RepositoryStats from '../components/RepositoryStats'
import MostRoastableRepo from '../components/MostRoastableRepo'
import PositiveFindings from '../components/PositiveFindings'
import ShareSection from '../components/ShareSection'
import Toast from '../components/Toast'

export default function ResultsDashboard({ roastData, username, onReset }) {
  const [toast, setToast] = useState({ message: '', type: 'success' })

  const handleToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleCloseToast = () => {
    setToast({ message: '', type: 'success' })
  }

  const effectiveUsername = username || roastData?.profile?.username || 'developer'

  return (
    <div className="min-h-screen bg-[#0a0a0f] bg-mesh-gradient text-slate-100 flex flex-col relative pb-16">
      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={handleCloseToast}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-purple-900/30 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-lg shadow-black/40">
        <div className="flex items-center gap-3">
          <span className="text-2xl animate-bounce">🔥</span>
          <div className="flex flex-col">
            <span className="font-black text-base sm:text-lg bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent leading-none">
              Roast My GitHub
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              Report for @{effectiveUsername}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-white/5 hover:bg-white/10 border border-purple-700/40 hover:border-purple-500 transition-all duration-200 transform hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5 text-orange-400" />
          <span>Roast Another</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {/* Row 1: Profile & Chaos Score */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProfileCard profile={roastData?.profile} />
          <ChaosScoreCard chaosScore={roastData?.chaos_score} />
        </div>

        {/* Row 2: Archetype & Repository Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ArchetypeCard archetype={roastData?.archetype} />
          <RepositoryStats activityMetrics={roastData?.activity_metrics} />
        </div>

        {/* Row 3: Language Chart & Prime Roast Repo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LanguageChart languageStats={roastData?.language_stats} />
          {roastData?.most_roastable_repo ? (
            <MostRoastableRepo mostRoastableRepo={roastData.most_roastable_repo} />
          ) : (
            <div className="bg-[#12121a] border border-purple-900/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
              <Flame className="w-10 h-10 text-purple-400 mb-2 opacity-50" />
              <h4 className="text-white font-bold mb-1">No Standout Offender</h4>
              <p className="text-xs text-slate-400">
                Your repos share the chaos equally without a single dominant crime scene.
              </p>
            </div>
          )}
        </div>

        {/* Section 4: Full Roast Breakdown */}
        <RoastSection roastCategories={roastData?.roast_categories} />

        {/* Section 5: Positive Findings */}
        {roastData?.positive_findings && roastData.positive_findings.length > 0 && (
          <PositiveFindings positiveFindings={roastData.positive_findings} />
        )}

        {/* Section 6: Share & Export Section */}
        <ShareSection
          roastData={roastData}
          username={effectiveUsername}
          onToast={handleToast}
        />
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-xs text-slate-500 font-mono">
        ROAST COMPLETE • ALL STATS GENERATED FROM PUBLIC REPOSITORY TELEMETRY
      </footer>
    </div>
  )
}
