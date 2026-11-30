import React, { useState } from 'react'
import { Flame, Info, ChevronDown, ChevronUp } from 'lucide-react'

const CATEGORY_ICONS = {
  'repo chaos': '🗂️',
  'abandoned museum': '🏛️',
  'readme dreamer': '📖',
  'language identity': '🌐',
  'popularity department': '⭐',
  'commit patterns': '📊',
}

const SEVERITY_CONFIG = {
  mild: {
    label: 'Mild',
    icon: '⚡',
    badgeClass: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30',
    borderHover: 'hover:border-yellow-500/40',
  },
  medium: {
    label: 'Medium',
    icon: '🔥',
    badgeClass: 'bg-orange-500/10 text-orange-300 border-orange-500/30',
    borderHover: 'hover:border-orange-500/40',
  },
  savage: {
    label: 'Savage',
    icon: '💀',
    badgeClass: 'bg-red-500/15 text-rose-300 border-red-500/40 glow-red',
    borderHover: 'hover:border-rose-500/50',
  },
}

export default function RoastSection({ roastCategories = [] }) {
  // Allow toggling category collapse state
  const [collapsedCategories, setCollapsedCategories] = useState({})

  if (!roastCategories || roastCategories.length === 0) {
    return null
  }

  const toggleCategory = (catName) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [catName]: !prev[catName],
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Flame className="w-5 h-5 text-orange-400" />
        <h3 className="text-xl font-bold text-white tracking-tight">
          Roast Breakdown by Category
        </h3>
      </div>

      {roastCategories.map((category) => {
        const catKey = (category.category_name || '').toLowerCase().trim()
        const emoji = CATEGORY_ICONS[catKey] || '🔥'
        const isCollapsed = !!collapsedCategories[category.category_name]
        const roasts = category.roasts || []

        return (
          <div
            key={category.category_name}
            className="bg-[#12121a] border border-purple-900/30 rounded-2xl overflow-hidden shadow-lg shadow-purple-900/10 transition-all duration-300"
          >
            {/* Category Header */}
            <button
              type="button"
              onClick={() => toggleCategory(category.category_name)}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-white/[0.02] hover:bg-white/[0.04] transition-colors border-b border-purple-900/20"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-xl bg-[#0a0a0f] border border-purple-900/30">
                  {emoji}
                </span>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-white">
                    {category.category_name}
                  </h4>
                  <span className="text-xs text-slate-400 font-mono">
                    {roasts.length} observation{roasts.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
              <div className="text-slate-400 hover:text-white p-1">
                {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
              </div>
            </button>

            {/* Roasts Grid */}
            {!isCollapsed && (
              <div className="p-4 sm:p-5 space-y-3">
                {roasts.map((roast, idx) => {
                  const severityKey = (roast.severity || 'mild').toLowerCase()
                  const severity = SEVERITY_CONFIG[severityKey] || SEVERITY_CONFIG.mild

                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl bg-[#0e0e15] border border-purple-900/20 ${severity.borderHover} transition-all duration-200 transform hover:-translate-y-0.5 relative group`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full border ${severity.badgeClass}`}
                        >
                          <span>{severity.icon}</span>
                          <span>{severity.label}</span>
                        </span>
                      </div>

                      {/* Roast Punchline */}
                      <p className="text-slate-100 text-sm sm:text-base font-medium leading-relaxed mb-2.5">
                        "{roast.text}"
                      </p>

                      {/* Factual Basis */}
                      {roast.factual_basis && (
                        <div className="flex items-start gap-1.5 text-xs text-slate-400 pt-2 border-t border-white/5">
                          <Info className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                          <span className="font-mono text-[11px] text-slate-400 leading-snug">
                            {roast.factual_basis}
                          </span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
