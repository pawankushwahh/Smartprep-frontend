import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center animate-fade-up">
        <p className="text-8xl font-display font-bold text-white/10 mb-4">404</p>
        <h1 className="text-2xl font-display font-bold text-white mb-2">Page not found</h1>
        <p className="text-white/40 mb-8">Looks like you wandered off the study path.</p>
        <Link to="/dashboard" className="btn-primary inline-block">
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
