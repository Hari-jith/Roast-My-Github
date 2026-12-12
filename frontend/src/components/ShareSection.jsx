import React, { useState } from 'react'
import html2canvas from 'html2canvas'
import { Camera, Copy, Check, Loader2 } from 'lucide-react'

export default function ShareSection({ roastData, username, onToast }) {
  const [isExporting, setIsExporting] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const profile = roastData?.profile || {}
  const archetype = roastData?.archetype || {}
  const chaosScore = roastData?.chaos_score || {}
  const categories = roastData?.roast_categories || []

  // Extract top 3 roasts (prioritize savage, then medium, then mild)
  const allRoasts = categories.flatMap((c) => c.roasts || [])
  const severityRank = { savage: 3, medium: 2, mild: 1 }
  const sortedRoasts = [...allRoasts].sort(
    (a, b) => (severityRank[b.severity] || 0) - (severityRank[a.severity] || 0)
  )
  const topRoasts = sortedRoasts.slice(0, 3)

  const roast1 = topRoasts[0]?.text || 'No significant roasts recorded.'
  const roast2 = topRoasts[1]?.text || 'Your repositories are surprisingly silent.'
  const roast3 = topRoasts[2]?.text || 'Even our scanner is speechless.'

  // Copy to clipboard
  const handleCopySummary = async () => {
    const summaryText = `🔥 GitHub Roast Report for @${username || profile.username || 'developer'}

Archetype: ${archetype.title || 'Unknown'}
Chaos Score: ${chaosScore.total ?? 0}/100

Top Roasts:
1. ${roast1}
2. ${roast2}
3. ${roast3}

Get roasted at: roast-my-github.dev`

    try {
      await navigator.clipboard.writeText(summaryText)
      setIsCopied(true)
      onToast?.('Roast summary copied to clipboard! 📋', 'success')
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      onToast?.('Failed to copy to clipboard', 'error')
    }
  }

  // Download roast card PNG
  const handleDownloadCard = async () => {
    const exportNode = document.getElementById('roast-card-export')
    if (!exportNode) {
      onToast?.('Export element not found', 'error')
      return
    }

    setIsExporting(true)
    try {
      const canvas = await html2canvas(exportNode, {
        backgroundColor: '#0a0a0f',
        scale: 2,
        useCORS: true,
        logging: false,
      })

      const link = document.createElement('a')
      link.download = `roast-${username || profile.username || 'developer'}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()

      onToast?.('Roast card downloaded successfully! 📸', 'success')
    } catch (err) {
      console.error('html2canvas export error:', err)
      onToast?.('Failed to capture image. Please try again.', 'error')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="bg-[#12121a] border border-purple-900/30 rounded-2xl p-6 sm:p-8 shadow-lg shadow-purple-900/20 text-center relative overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <h3 className="text-xl sm:text-2xl font-black text-white mb-2 relative z-10">
        Share The Humiliation
      </h3>
      <p className="text-sm text-slate-400 max-w-md mx-auto mb-6 relative z-10">
        Flex your Chaos Score or roast your teammates on Twitter, LinkedIn, and Discord.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
        <button
          type="button"
          onClick={handleDownloadCard}
          disabled={isExporting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-white text-sm sm:text-base shadow-lg bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 transition-all duration-200 transform hover:scale-105 active:scale-95 glow-purple disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          {isExporting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Camera className="w-5 h-5" />
          )}
          <span>Download Roast Card 📸</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-slate-200 hover:text-white text-sm sm:text-base bg-white/5 hover:bg-white/10 border border-purple-700/40 transition-all duration-200 transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          {isCopied ? (
            <Check className="w-5 h-5 text-emerald-400" />
          ) : (
            <Copy className="w-5 h-5 text-purple-400" />
          )}
          <span>{isCopied ? 'Copied!' : 'Copy Roast Summary 📋'}</span>
        </button>
      </div>

      {/* OFF-SCREEN CARD TEMPLATE FOR PNG CAPTURE */}
      <div
        id="roast-card-export"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: '0',
          width: '640px',
          backgroundColor: '#0a0a0f',
          color: '#ffffff',
          padding: '32px',
          borderRadius: '24px',
          border: '2px solid rgba(139, 92, 246, 0.4)',
          fontFamily: 'Inter, sans-serif',
          boxSizing: 'border-box',
        }}
      >
        {/* Card Header Branding */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '28px' }}>🔥</span>
            <span style={{ fontSize: '20px', fontWeight: '900', color: '#f97316' }}>
              Roast My GitHub
            </span>
          </div>
          <span style={{ fontSize: '12px', color: '#a78bfa', fontFamily: 'monospace' }}>
            roast-my-github.dev
          </span>
        </div>

        {/* User & Score Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#12121a', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img
              src={profile.avatar_url || `https://github.com/${username || 'developer'}.png`}
              crossOrigin="anonymous"
              alt="avatar"
              style={{ width: '64px', height: '64px', borderRadius: '16px', border: '2px solid #8b5cf6', objectFit: 'cover' }}
            />
            <div>
              <div style={{ fontSize: '20px', fontWeight: '800', color: '#ffffff' }}>
                {profile.name || username || 'Developer'}
              </div>
              <div style={{ fontSize: '14px', color: '#a78bfa', fontFamily: 'monospace' }}>
                @{username || profile.username || 'developer'}
              </div>
              <div style={{ fontSize: '13px', color: '#f97316', fontWeight: '600', marginTop: '4px' }}>
                {archetype.title || 'Code Enigma'}
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '11px', color: '#94a3b8', textTransform: 'uppercase', fontFamily: 'monospace' }}>
              Chaos Score
            </div>
            <div style={{ fontSize: '38px', fontWeight: '900', color: '#ef4444', lineHeight: '1' }}>
              {chaosScore.total ?? 0}
              <span style={{ fontSize: '14px', color: '#64748b' }}>/100</span>
            </div>
          </div>
        </div>

        {/* Top 3 Roasts */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: '#94a3b8', marginBottom: '10px', fontFamily: 'monospace' }}>
            Top Diagnostic Observations:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {topRoasts.map((r, i) => (
              <div
                key={i}
                style={{
                  padding: '12px 14px',
                  backgroundColor: '#161622',
                  borderRadius: '12px',
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  fontSize: '13px',
                  lineHeight: '1.4',
                  color: '#e2e8f0',
                }}
              >
                <span style={{ color: '#f97316', marginRight: '6px', fontWeight: 'bold' }}>•</span>
                "{r.text}"
              </div>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '11px', color: '#64748b' }}>
          <span>github.com/{username || profile.username || 'developer'}</span>
          <span>Certified Brutal Diagnostic</span>
        </div>
      </div>
    </div>
  )
}
