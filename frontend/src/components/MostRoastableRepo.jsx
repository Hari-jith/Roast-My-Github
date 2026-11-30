import React from 'react'
import { Flame, ExternalLink, Target } from 'lucide-react'

export default function MostRoastableRepo({ mostRoastableRepo }) {
  if (!mostRoastableRepo || !mostRoastableRepo.name) {
    return null
  }

  const reasons = mostRoastableRepo.reasons || []

  return (
    <div className="bg-[#12121a] border border-orange-500/30 rounded-2xl p-6 shadow-lg shadow-orange-950/20 relative overflow-hidden transition-all duration-300 hover:border-orange-500/50">
      {/* Background glow banner */}
      <div className="absolute top-0 right-0 w-56 h-56 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Target Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-orange-400" />
          <h3 className="text-lg font-bold text-white">Target Acquired: Prime Roast Repository</h3>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 font-bold">
          Top Offender
        </span>
      </div>

      {/* Repo Title & Link */}
      <div className="p-4 rounded-xl bg-orange-950/20 border border-orange-500/20 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-mono text-orange-400 uppercase tracking-wider block mb-1">
            Repository
          </span>
          <h4 className="text-xl font-black text-white font-mono break-all">
            {mostRoastableRepo.name}
          </h4>
        </div>

        {mostRoastableRepo.url && (
          <a
            href={mostRoastableRepo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-500/20 hover:bg-orange-500/30 text-orange-200 border border-orange-500/40 transition-colors shrink-0 self-start sm:self-center"
          >
            <span>Inspect Crime Scene</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      {/* Reasons List */}
      {reasons.length > 0 && (
        <div className="space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Why this repo is our favorite target:
          </span>
          <div className="grid grid-cols-1 gap-2">
            {reasons.map((reason, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-lg bg-white/[0.02] border border-white/5 text-xs sm:text-sm text-slate-300"
              >
                <Flame className="w-4 h-4 text-orange-400 shrink-0 mt-0.5 fill-orange-400/20" />
                <span className="leading-snug">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
