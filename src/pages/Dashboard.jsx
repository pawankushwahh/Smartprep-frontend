import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getRecommendations, getUserProgress } from '../api/api'
import { mockTopics, mockProgress, delay } from '../api/mockData'
import TopicCard from '../components/TopicCard'
import ProgressBar from '../components/ProgressBar'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'
import Navbar from '../components/Navbar'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Dashboard() {
  const { user } = useAuth()
  const [topics, setTopics] = useState([])
  const [progress, setProgress] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const subjects = (() => {
    try { return JSON.parse(localStorage.getItem('selectedSubjects') || '[]') } catch { return [] }
  })()

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      if (USE_MOCK) {
        await delay(1000)
        setTopics(mockTopics)
        setProgress(mockProgress)
      } else {
        const [recRes, progRes] = await Promise.all([
          getRecommendations(user?.examType || 'UPSC', subjects),
          getUserProgress(),
        ])
        setTopics(recRes.data.topics || [])
        setProgress(progRes.data.progress || {})
      }
    } catch {
      setError('Could not load recommendations. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [user, subjects.join()])

  useEffect(() => { fetchData() }, [fetchData])

  const highPriority = topics.filter(t => t.priority === 'high')
  const rest = topics.filter(t => t.priority !== 'high')
  const progressEntries = Object.entries(progress)

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <p className="text-white/40 text-sm font-mono mb-1">{getGreeting()},</p>
          <h1 className="text-3xl font-display font-bold text-white">
            {user?.name?.split(' ')[0] || 'Student'} 👋
          </h1>
          <p className="text-white/50 mt-1">
            Here's your AI-curated study plan for{' '}
            <span className="text-sapphire-400">{user?.examType || 'your exam'}</span>
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <Spinner size="lg" text="AI is building your study plan..." />
          </div>
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchData} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Topics — main column */}
            <div className="lg:col-span-2 space-y-6">
              {/* High priority */}
              {highPriority.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <h2 className="section-title text-lg">🔴 Focus Today</h2>
                    <span className="badge badge-high">{highPriority.length}</span>
                  </div>
                  <div className="grid gap-3">
                    {highPriority.map((t, i) => <TopicCard key={t.name} topic={t} index={i} />)}
                  </div>
                </section>
              )}

              {/* Other topics */}
              {rest.length > 0 && (
                <section>
                  <h2 className="section-title text-lg mb-4">📚 Also Recommended</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {rest.map((t, i) => <TopicCard key={t.name} topic={t} index={i} />)}
                  </div>
                </section>
              )}

              {topics.length === 0 && (
                <div className="card p-10 text-center">
                  <p className="text-white/40 mb-4">No topics yet.</p>
                  <Link to="/onboarding" className="btn-primary text-sm px-4 py-2 inline-block">
                    Set up subjects
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Progress */}
              <div className="card p-6">
                <h3 className="font-display font-semibold text-white mb-5">Your Progress</h3>
                {progressEntries.length > 0 ? (
                  <div className="space-y-4">
                    {progressEntries.map(([subj, pct], i) => (
                      <ProgressBar key={subj} subject={subj} percent={pct} index={i} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-white/30">No progress data yet</p>
                )}
              </div>

              {/* Quick links */}
              <div className="card p-6">
                <h3 className="font-display font-semibold text-white mb-4">Quick Access</h3>
                <div className="space-y-2">
                  {[
                    { to: '/notes', label: '✦ Generate AI Notes', sub: 'For any topic instantly' },
                    { to: '/resources', label: '📖 Study Resources', sub: 'Curated links by topic' },
                  ].map(({ to, label, sub }) => (
                    <Link key={to} to={to} className="block p-3 rounded-xl hover:bg-white/5 transition-colors group">
                      <p className="text-sm font-medium text-white group-hover:text-sapphire-300 transition-colors">{label}</p>
                      <p className="text-xs text-white/40 mt-0.5">{sub}</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="card p-6">
                <h3 className="font-display font-semibold text-white mb-4">Overview</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Topics', value: topics.length },
                    { label: 'High Priority', value: highPriority.length },
                    { label: 'Subjects', value: subjects.length || progressEntries.length },
                    { label: 'Avg Progress', value: progressEntries.length ? Math.round(progressEntries.reduce((a, [, v]) => a + v, 0) / progressEntries.length) + '%' : '—' },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-white/3 rounded-xl p-3 text-center">
                      <p className="text-xl font-display font-bold text-white">{value}</p>
                      <p className="text-xs text-white/40 mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
