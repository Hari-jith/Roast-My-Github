import React from 'react'
import { ExternalLink, MapPin, Building2, Globe, Users, BookOpen, Calendar } from 'lucide-react'

export default function ProfileCard({ profile }) {
  if (!profile) return null

  const formattedDate = profile.created_at
    ? new Date(profile.created_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
      })
    : null

  return (
    <div className="bg-[#12121a] border border-purple-900/30 rounded-2xl p-6 shadow-lg shadow-purple-900/20 relative overflow-hidden transition-all duration-300 hover:border-purple-800/40">
      {/* Background glow accent */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/5 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Avatar with purple glow border */}
        <div className="relative shrink-0">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-0.5 bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-500 shadow-lg shadow-purple-900/40">
            <img
              src={profile.avatar_url || `https://github.com/${profile.username}.png`}
              alt={`${profile.username}'s avatar`}
              className="w-full h-full object-cover rounded-[14px] bg-[#0a0a0f]"
              onError={(e) => {
                e.target.src = 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
              }}
            />
          </div>
        </div>

        {/* User Details */}
        <div className="flex-1 text-center sm:text-left min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
            <h2 className="text-xl sm:text-2xl font-bold text-white truncate">
              {profile.name || profile.username}
            </h2>
            <a
              href={profile.html_url || `https://github.com/${profile.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 text-purple-300 hover:text-white border border-purple-700/30 transition-all self-center sm:self-auto"
            >
              <span>View on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-purple-400 font-mono text-sm mb-3">
            @{profile.username}
          </p>

          {profile.bio && (
            <p className="text-slate-300 text-sm leading-relaxed mb-4 italic">
              "{profile.bio}"
            </p>
          )}

          {/* Metadata Row: Location, Company, Blog */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-xs text-slate-400 mb-5">
            {profile.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>{profile.location}</span>
              </span>
            )}
            {profile.company && (
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{profile.company}</span>
              </span>
            )}
            {profile.blog && (
              <a
                href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-400 hover:text-orange-400 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <span className="truncate max-w-[150px]">{profile.blog}</span>
              </a>
            )}
            {formattedDate && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>Joined {formattedDate}</span>
              </span>
            )}
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-center">
            <div className="px-2">
              <span className="block text-lg font-bold text-white font-mono">
                {profile.public_repos ?? 0}
              </span>
              <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                <BookOpen className="w-3 h-3 text-purple-400" /> Repos
              </span>
            </div>
            <div className="px-2 border-x border-white/5">
              <span className="block text-lg font-bold text-white font-mono">
                {profile.followers ?? 0}
              </span>
              <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                <Users className="w-3 h-3 text-orange-400" /> Followers
              </span>
            </div>
            <div className="px-2">
              <span className="block text-lg font-bold text-white font-mono">
                {profile.following ?? 0}
              </span>
              <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                <Users className="w-3 h-3 text-blue-400" /> Following
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
