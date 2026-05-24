import { useState } from 'react'
import { generateNotes } from '../api/api'
import { mockNotes, delay } from '../api/mockData'
import Navbar from '../components/Navbar'
import Spinner from '../components/Spinner'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

// Minimal markdown renderer (bold, headings, lists, tables, code)
function renderMarkdown(md) {
  if (!md) return ''
  const lines = md.split('\n')
  let html = ''
  let inTable = false

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i]

    // Tables
    if (line.startsWith('|')) {
      if (!inTable) { html += '<div class="overflow-x-auto my-4"><table class="w-full text-sm border-collapse">'; inTable = true }
      const cells = line.split('|').filter((_, ci) => ci !== 0 && ci !== line.split('|').length - 1)
      const isSep = cells.every(c => /^[-:]+$/.test(c.trim()))
      if (isSep) continue
      const isHeader = lines[i - 1] === undefined || !lines[i - 1].startsWith('|') || (lines[i + 1] && lines[i + 1].startsWith('|') && lines[i + 1].includes('---'))
      const tag = isHeader && i === lines.findIndex(l => l.startsWith('|')) ? 'th' : 'td'
      html += `<tr>${cells.map(c => `<${tag} class="border border-white/10 px-3 py-2 text-left ${tag === 'th' ? 'bg-white/5 font-semibold text-white' : 'text-white/70'}">${inlineFormat(c.trim())}</${tag}>`).join('')}</tr>`
      continue
    } else if (inTable) {
      html += '</table></div>'
      inTable = false
    }

    if (line.startsWith('### ')) html += `<h3 class="text-base font-display font-semibold text-white mt-5 mb-2">${inlineFormat(line.slice(4))}</h3>`
    else if (line.startsWith('## ')) html += `<h2 class="text-lg font-display font-bold text-sapphire-300 mt-6 mb-3 pb-2 border-b border-white/5">${inlineFormat(line.slice(3))}</h2>`
    else if (line.startsWith('# ')) html += `<h1 class="text-xl font-display font-bold text-white mt-6 mb-3">${inlineFormat(line.slice(2))}</h1>`
    else if (line.startsWith('- ') || line.startsWith('* ')) html += `<li class="ml-4 text-white/75 text-sm py-0.5 list-disc">${inlineFormat(line.slice(2))}</li>`
    else if (/^\d+\. /.test(line)) html += `<li class="ml-4 text-white/75 text-sm py-0.5 list-decimal">${inlineFormat(line.replace(/^\d+\. /, ''))}</li>`
    else if (line.trim() === '') html += '<div class="h-2"></div>'
    else html += `<p class="text-white/75 text-sm leading-relaxed">${inlineFormat(line)}</p>`
  }

  if (inTable) html += '</table></div>'
  return html
}

function inlineFormat(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="text-white/90">$1</em>')
    .replace(/`(.+?)`/g, '<code class="font-mono text-xs bg-white/10 px-1.5 py-0.5 rounded text-mint-400">$1</code>')
}

const QUICK_TOPICS = [
  'Constitutional History', 'Fundamental Rights', 'Mughal Empire',
  'Monsoon System', 'Fiscal Policy', 'Green Revolution',
]

export default function Notes() {
  const [topic, setTopic] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastTopic, setLastTopic] = useState('')

  const handleGenerate = async (t) => {
    const topicToUse = t || topic.trim()
    if (!topicToUse) { setError('Please enter a topic.'); return }
    setLoading(true)
    setError('')
    setNotes('')
    try {
      if (USE_MOCK) {
        await delay(1800)
        setNotes(mockNotes)
      } else {
        const res = await generateNotes(topicToUse)
        setNotes(res.data.notes || '')
      }
      setLastTopic(topicToUse)
    } catch {
      setError('Failed to generate notes. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(notes)
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <h1 className="text-3xl font-display font-bold text-white">AI Notes Generator</h1>
          <p className="text-white/40 mt-1">Enter any topic and get comprehensive study notes instantly</p>
        </div>

        {/* Input card */}
        <div className="card p-6 mb-6 animate-fade-up stagger-1">
          <div className="flex gap-3">
            <input
              type="text"
              value={topic}
              onChange={e => { setTopic(e.target.value); setError('') }}
              onKeyDown={e => e.key === 'Enter' && handleGenerate()}
              placeholder="e.g. Indian Constitutional History, Photosynthesis, Newton's Laws..."
              className="input-field flex-1"
            />
            <button
              onClick={() => handleGenerate()}
              disabled={loading || !topic.trim()}
              className="btn-primary px-5 flex-shrink-0 flex items-center gap-2"
            >
              {loading ? <Spinner size="sm" /> : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </div>

          {error && <p className="text-rose-400 text-sm mt-3">{error}</p>}

          {/* Quick topics */}
          <div className="mt-4">
            <p className="text-xs text-white/30 mb-2 font-mono">Quick topics:</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_TOPICS.map(qt => (
                <button
                  key={qt}
                  onClick={() => { setTopic(qt); handleGenerate(qt) }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-sapphire-600/20 border border-white/5 hover:border-sapphire-500/30 text-white/60 hover:text-sapphire-300 transition-all"
                >
                  {qt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="card p-12 text-center animate-fade-in">
            <Spinner size="lg" text={`Generating notes on "${topic}"...`} />
            <p className="text-xs text-white/20 mt-4 font-mono">AI is thinking — this may take 10–20 seconds</p>
          </div>
        )}

        {/* Notes output */}
        {!loading && notes && (
          <div className="card p-6 animate-fade-up">
            {/* Notes header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
              <div>
                <h2 className="font-display font-bold text-white">{lastTopic}</h2>
                <p className="text-xs text-white/30 mt-0.5 font-mono">AI-generated study notes</p>
              </div>
              <button
                onClick={handleCopy}
                className="btn-secondary text-sm px-4 py-2 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Copy
              </button>
            </div>

            {/* Rendered markdown */}
            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(notes) }}
            />
          </div>
        )}
      </main>
    </div>
  )
}
