import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

const EXAM_SUBJECTS = {
  UPSC: ['History', 'Polity', 'Geography', 'Economy', 'Science & Technology', 'Environment', 'Ethics'],
  JEE: ['Physics', 'Chemistry', 'Mathematics'],
  NEET: ['Physics', 'Chemistry', 'Biology'],
  GATE: ['Mathematics', 'General Aptitude', 'Core Engineering'],
  CAT: ['Verbal Ability', 'Data Interpretation', 'Logical Reasoning', 'Quantitative Aptitude'],
  SSC: ['General Intelligence', 'General Awareness', 'English', 'Quantitative Aptitude'],
  IBPS: ['Reasoning', 'English', 'Quantitative Aptitude', 'General Awareness', 'Computer Awareness'],
  Other: ['Mathematics', 'English', 'General Knowledge', 'Reasoning'],
}

export default function Onboarding() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const examType = user?.examType || 'UPSC'
  const subjects = EXAM_SUBJECTS[examType] || EXAM_SUBJECTS.Other

  const [selected, setSelected] = useState([])
  const [targetDate, setTargetDate] = useState('')
  const [loading, setLoading] = useState(false)

  const toggle = (sub) =>
    setSelected(s => s.includes(sub) ? s.filter(x => x !== sub) : [...s, sub])

  const handleStart = async () => {
    if (selected.length === 0) return
    setLoading(true)
    // Save to localStorage for now; backend can store this
    localStorage.setItem('selectedSubjects', JSON.stringify(selected))
    localStorage.setItem('targetDate', targetDate)
    await new Promise(r => setTimeout(r, 600))
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-sapphire-600/8 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-lg animate-fade-up">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sapphire-500/10 border border-sapphire-500/20 text-sapphire-400 text-xs font-mono mb-4">
            ✦ Step 2 of 2
          </div>
          <h1 className="text-3xl font-display font-bold text-white">Personalise your prep</h1>
          <p className="text-white/40 mt-2">Choose subjects for <span className="text-sapphire-400">{examType}</span></p>
        </div>

        <div className="card p-8 space-y-7">
          {/* Subject selection */}
          <div>
            <p className="label mb-3">Select subjects to study</p>
            <div className="flex flex-wrap gap-2">
              {subjects.map(sub => (
                <button
                  key={sub}
                  onClick={() => toggle(sub)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-150 ${
                    selected.includes(sub)
                      ? 'bg-sapphire-600/30 border-sapphire-500/50 text-sapphire-300'
                      : 'bg-white/3 border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {selected.includes(sub) && <span className="mr-1.5">✓</span>}
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {/* Target date */}
          <div>
            <label className="label">Exam date (optional)</label>
            <input
              type="date"
              value={targetDate}
              onChange={e => setTargetDate(e.target.value)}
              className="input-field"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <button
            onClick={handleStart}
            disabled={loading || selected.length === 0}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {loading ? <><Spinner size="sm" /> Setting up...</> : `Start Studying → ${selected.length > 0 ? `${selected.length} subjects` : ''}`}
          </button>

          {selected.length === 0 && (
            <p className="text-center text-xs text-white/30">Select at least one subject to continue</p>
          )}
        </div>
      </div>
    </div>
  )
}
