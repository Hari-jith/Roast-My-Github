import React from 'react'
import { Sparkles, HeartHandshake, CheckCircle2 } from 'lucide-react'

export default function PositiveFindings({ positiveFindings = [] }) {
  if (!positiveFindings || positiveFindings.length === 0) {
    return null
  }

  return (
    <div className="bg-[#12121a] border border-emerald-900/30 rounded-2xl p-6 shadow-lg shadow-emerald-950/20 relative overflow-hidden transition-all duration-300 hover:border-emerald-800/40">
      {/* Background glow banner */}
      <div className="absolute top-0 right-0 w-56 h-56 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-white">Silver Linings (Not All Hope Is Lost)</h3>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
          Genuine Props
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {positiveFindings.map((finding, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <h4 className="text-sm font-bold text-emerald-300">
                {finding.title}
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {finding.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
