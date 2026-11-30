import React from 'react'
import {
  FolderGit2,
  Star,
  GitFork,
  Archive,
  Activity,
  GitPullRequest,
  BarChart3,
} from 'lucide-react'

export default function RepositoryStats({ activityMetrics }) {
  if (!activityMetrics) return null

  const totalRepos = activityMetrics.total_repos ?? 0
  const forkedRepos = activityMetrics.forked_repos ?? 0
  const originalRepos = activityMetrics.original_repos ?? (totalRepos - forkedRepos)
  const totalStars = activityMetrics.total_stars ?? 0
  const totalForks = activityMetrics.total_forks ?? 0
  const inactiveCount = activityMetrics.inactive_repos_count ?? 0
  const recentActivity = activityMetrics.recent_activity_repos ?? 0
  const avgStars = activityMetrics.avg_stars ? activityMetrics.avg_stars.toFixed(1) : '0.0'

  const forkRatioPercent = totalRepos > 0
    ? Math.round((forkedRepos / totalRepos) * 100)
    : 0

  const stats = [
    {
      label: 'Total Repos',
      value: totalRepos,
      subtitle: `${originalRepos} original, ${forkedRepos} forked`,
      icon: FolderGit2,
      color: 'text-purple-400',
      bgColor: 'bg-purple-950/40',
      borderColor: 'border-purple-800/30',
    },
    {
      label: 'Total Stars',
      value: totalStars,
      subtitle: `Avg ${avgStars} per repository`,
      icon: Star,
      color: 'text-amber-400',
      bgColor: 'bg-amber-950/40',
      borderColor: 'border-amber-800/30',
    },
    {
      label: 'Total Forks',
      value: totalForks,
      subtitle: 'Code replicated elsewhere',
      icon: GitFork,
      color: 'text-blue-400',
      bgColor: 'bg-blue-950/40',
      borderColor: 'border-blue-800/30',
    },
    {
      label: 'Inactive Repos',
      value: inactiveCount,
      subtitle: 'Untouched over 180 days',
      icon: Archive,
      color: 'text-rose-400',
      bgColor: 'bg-rose-950/40',
      borderColor: 'border-rose-800/30',
    },
    {
      label: 'Recent Activity (90d)',
      value: recentActivity,
      subtitle: 'Active in the last quarter',
      icon: Activity,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-950/40',
      borderColor: 'border-emerald-800/30',
    },
    {
      label: 'Fork Ratio',
      value: `${forkRatioPercent}%`,
      subtitle: `${forkedRepos} of ${totalRepos} repos are forks`,
      icon: GitPullRequest,
      color: 'text-orange-400',
      bgColor: 'bg-orange-950/40',
      borderColor: 'border-orange-800/30',
    },
  ]

  return (
    <div className="bg-[#12121a] border border-purple-900/30 rounded-2xl p-6 shadow-lg shadow-purple-900/20">
      <div className="flex items-center gap-2 mb-5">
        <BarChart3 className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-bold text-white">Repository Diagnostics</h3>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className={`p-4 rounded-xl bg-white/[0.02] border ${stat.borderColor} hover:bg-white/[0.04] transition-all duration-200 transform hover:-translate-y-0.5 group`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
                  {stat.label}
                </span>
                <div className={`p-1.5 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono mb-1">
                {stat.value}
              </div>
              {stat.subtitle && (
                <div className="text-[11px] text-slate-500 leading-tight truncate">
                  {stat.subtitle}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
