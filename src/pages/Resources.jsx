import { useState, useCallback } from 'react'
import { getResources } from '../api/api'
import { mockResources, delay } from '../api/mockData'
import Navbar from '../components/Navbar'
import ResourceCard from '../components/ResourceCard'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const QUICK_TOPICS = [
  'Constitutional History', 'Fundamental Rights', 'Indian Geography',
  'Fiscal Policy', 'Mughal Empire', 'Climate & Monsoon',
  'Modern History', 'International Relations',
]

export default function Resources() {
  const [topic, setTopic] = useState('')
  const [resources, setResources] = useState([])
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastTopic, setLastTopic] = useState('')

  const fetchResources = useCallback(async (t) => {
    const topicToUse = t || topic.trim()
    if (!topicToUse) { setError('Please enter a topic.'); return }
    setLoading(true)
    setError('')
    setResources([])
    try {
      if (USE_MOCK) {
        await delay(900)
        setResources(mockResources)
      } else {
        const res = await getResources(topicToUse)
        setResources(res.data.resources || [])
      }
      setLastTopic(topicToUse)
      setSearched(true)
    } catch {
      setError('Could not load resources. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [topic])

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <h1 className="text-3xl font-display font-bold text-white">Study Resources</h1>
          <p className="text-white/40 mt-1">Curated study links, PDFs, and references for any topic</p>
        </div>

        {/* Search */}
        <div className="card p-6 mb-6 animate-fade-up stagger-1">
          <div className="flex gap-3">
            <input
              type="text"
              value={topic}
              onChange={e => { setTopic(e.target.value); setError('') }}
              onKeyDown={e => e.key === 'Enter' && fetchResources()}
              placeholder="Search resources for a topic..."
              className="input-field flex-1"
            />
            <button
              onClick={() => fetchResources()}
              disabled={loading || !topic.trim()}
              className="btn-primary px-5 flex-shrink-0 flex items-center gap-2"
            >
              {loading ? <Spinner size="sm" /> : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
              Search
            </button>
          </div>

          {error && <p className="text-rose-400 text-sm mt-3">{error}</p>}

          {/* Quick topics */}
          <div className="mt-4">
            <p className="text-xs text-white/30 mb-2 font-mono">Browse by topic:</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_TOPICS.map(qt => (
                <button
                  key={qt}
                  onClick={() => { setTopic(qt); fetchResources(qt) }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-sapphire-600/20 border border-white/5 hover:border-sapphire-500/30 text-white/60 hover:text-sapphire-300 transition-all"
                >
                  {qt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="card p-12 text-center">
            <Spinner size="lg" text={`Finding resources for "${topic}"...`} />
          </div>
        )}

        {/* Error */}
        {!loading && error && <ErrorMessage message={error} onRetry={() => fetchResources()} />}

        {/* Results */}
        {!loading && resources.length > 0 && (
          <div className="animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-white">
                Resources for <span className="text-sapphire-400">{lastTopic}</span>
              </h2>
              <span className="text-xs text-white/30 font-mono">{resources.length} found</span>
            </div>
            <div className="space-y-3">
              {resources.map((r, i) => (
                <ResourceCard key={i} resource={r} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Empty state after search */}
        {!loading && searched && resources.length === 0 && !error && (
          <div className="card p-10 text-center">
            <p className="text-3xl mb-3">📭</p>
            <p className="text-white/50">No resources found for "{lastTopic}"</p>
            <p className="text-white/30 text-sm mt-1">Try a different topic or check back later</p>
          </div>
        )}

        {/* Default state */}
        {!loading && !searched && (
          <div className="card p-10 text-center text-white/30">
            <p className="text-3xl mb-3">📚</p>
            <p>Search for a topic to see curated resources</p>
          </div>
        )}
      </main>
    </div>
  )
}
