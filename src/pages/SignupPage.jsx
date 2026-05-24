import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { signup as apiSignup } from '../api/api'
import { mockUser, delay } from '../api/mockData'
import Spinner from '../components/Spinner'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const EXAMS = ['UPSC', 'JEE', 'NEET', 'GATE', 'CAT', 'SSC', 'IBPS', 'State PSC', 'Other']

export default function SignupPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', examType: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const { name, email, password, examType } = form
    if (!name || !email || !password || !examType) { setError('Please fill in all fields.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true)
    setError('')
    try {
      if (USE_MOCK) {
        await delay(1000)
        login('mock-token-xyz', { ...mockUser, name, email, examType })
        navigate('/onboarding')
      } else {
        const res = await apiSignup(form)
        login(res.data.token, res.data.user)
        navigate('/onboarding')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create account. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-sapphire-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-mint-500/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md animate-fade-up">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-sapphire-600 flex items-center justify-center text-white font-display font-bold shadow-lg shadow-sapphire-500/25">
              S
            </div>
            <span className="font-display font-bold text-2xl text-white">SmartPrep</span>
          </Link>
          <h1 className="text-3xl font-display font-bold text-white">Create your account</h1>
          <p className="text-white/40 mt-2">Start your AI-powered study journey</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="Arjun Sharma" className="input-field" autoComplete="name" />
            </div>
            <div>
              <label className="label">Email address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="you@example.com" className="input-field" autoComplete="email" />
            </div>
            <div>
              <label className="label">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange}
                placeholder="Min. 6 characters" className="input-field" autoComplete="new-password" />
            </div>
            <div>
              <label className="label">Target Exam</label>
              <select name="examType" value={form.examType} onChange={handleChange} className="input-field">
                <option value="">Select your exam</option>
                {EXAMS.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>

            {error && (
              <div className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <><Spinner size="sm" /> Creating account...</> : 'Create Account'}
            </button>
          </form>
        </div>

        <p className="text-center text-white/40 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-sapphire-400 hover:text-sapphire-300 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
