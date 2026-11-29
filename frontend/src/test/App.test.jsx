import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import App from '../App'

// ── Mock the API module so we control fetchRoast directly ─────────────────────
vi.mock('../api/github', () => ({
  fetchRoast: vi.fn(),
  checkHealth: vi.fn(),
}))

// ── Mock Recharts to avoid 0x0 container size issues in jsdom ─────────────────
vi.mock('recharts', async () => {
  const original = await vi.importActual('recharts')
  return {
    ...original,
    ResponsiveContainer: ({ children }) => (
      <div style={{ width: 500, height: 300 }}>{children}</div>
    ),
  }
})

// ── Shared mock payload ───────────────────────────────────────────────────────
const mockRoastData = {
  profile: {
    username: 'testdev',
    name: 'Test Developer',
    bio: 'Just another coder',
    avatar_url: 'https://github.com/testdev.png',
    html_url: 'https://github.com/testdev',
    public_repos: 10,
    followers: 25,
    following: 15,
    created_at: '2021-01-01T00:00:00Z',
    location: 'Cyberspace',
    company: 'Indie',
    blog: 'https://testdev.com',
  },
  activity_metrics: {
    total_repos: 10,
    original_repos: 7,
    forked_repos: 3,
    avg_stars: 2.1,
    total_stars: 21,
    total_forks: 5,
    most_starred_repo: 'cool-tool',
    most_starred_repo_url: 'https://github.com/testdev/cool-tool',
    languages: ['JavaScript', 'Python'],
    inactive_repos_count: 4,
    repos_without_description: 1,
    newest_repo_age_days: 15,
    oldest_repo_age_days: 900,
    recent_activity_repos: 2,
  },
  language_stats: [
    { language: 'JavaScript', count: 7, percentage: 70 },
    { language: 'Python', count: 3, percentage: 30 },
  ],
  chaos_score: {
    total: 65,
    breakdown: [
      { factor: 'Abandoned Projects', score: 20, max_score: 25, explanation: 'Lots of cobwebs.' },
    ],
    interpretation: 'High disorder detected.',
    disclaimer: 'Calculated algorithmically.',
  },
  archetype: {
    title: 'The Framework Hopper',
    description: 'Switches stacks constantly.',
    explanation: 'Never stays with one framework for more than two months.',
    confidence: 'high',
  },
  roast_categories: [
    {
      category_name: 'Repo Chaos',
      roasts: [
        {
          category: 'Repo Chaos',
          text: 'You start projects like you start new hobbies: with enthusiasm, lasting 48 hours.',
          severity: 'savage',
          factual_basis: '10 repos, 4 untouched for years.',
        },
      ],
    },
  ],
  positive_findings: [
    { title: 'Active Contributions', description: 'You write code consistently.' },
  ],
  most_roastable_repo: {
    name: 'testdev/todo-app-final-v2',
    url: 'https://github.com/testdev/todo-app-final-v2',
    reasons: ['Yet another todo app', 'No tests'],
  },
  warnings: [],
}

import { fetchRoast } from '../api/github'

// ── Helper: wait for the results dashboard ───────────────────────────────────
// The "Roast Another" button text is unique to the dashboard header.
async function waitForResultsDashboard() {
  await waitFor(() => {
    // The "Roast Another" span text only exists when the results dashboard renders
    const spans = screen.getAllByText(/Roast Another/i)
    expect(spans.length).toBeGreaterThan(0)
  }, { timeout: 5000 })
}

describe('App Component Workflow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders landing page initially', () => {
    render(<App />)
    expect(screen.getByText('Roast My GitHub')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter GitHub username')).toBeInTheDocument()
  })

  it('transitions to loading then results on successful fetch', async () => {
    fetchRoast.mockResolvedValueOnce(mockRoastData)

    render(<App />)

    const input = screen.getByPlaceholderText('Enter GitHub username')
    const button = screen.getByRole('button', { name: /roast me/i })

    fireEvent.change(input, { target: { value: 'testdev' } })
    fireEvent.click(button)

    // Should immediately show loading view
    expect(screen.getByText(/Analyzing/i)).toBeInTheDocument()

    // Wait until results dashboard is shown
    await waitForResultsDashboard()

    // Profile avatar img is unique — only one exists
    const avatar = screen.getByAltText("testdev's avatar")
    expect(avatar).toBeInTheDocument()
  })

  it('shows error page on API error', async () => {
    fetchRoast.mockRejectedValueOnce({ status: 404, message: 'GitHub user not found' })

    render(<App />)

    const input = screen.getByPlaceholderText('Enter GitHub username')
    const button = screen.getByRole('button', { name: /roast me/i })

    fireEvent.change(input, { target: { value: 'nonexistentuser999' } })
    fireEvent.click(button)

    await waitFor(() => {
      expect(screen.getByText('Developer Not Found')).toBeInTheDocument()
    }, { timeout: 5000 })
  })

  it('Roast Another button returns to landing page', async () => {
    fetchRoast.mockResolvedValueOnce(mockRoastData)

    render(<App />)

    const input = screen.getByPlaceholderText('Enter GitHub username')
    const button = screen.getByRole('button', { name: /roast me/i })

    fireEvent.change(input, { target: { value: 'testdev' } })
    fireEvent.click(button)

    // Wait for results dashboard
    await waitForResultsDashboard()

    // Click the "Roast Another" button (get first match which is the header button)
    const resetBtn = screen.getAllByText(/Roast Another/i)[0].closest('button')
    expect(resetBtn).toBeInTheDocument()
    fireEvent.click(resetBtn)

    // Should be back on landing
    await waitFor(() => {
      expect(screen.getByPlaceholderText('Enter GitHub username')).toBeInTheDocument()
    })
  })
})
