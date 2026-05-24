export default function ProgressBar({ subject, percent, index = 0 }) {
  const color =
    percent >= 70 ? 'from-mint-500 to-mint-400' :
    percent >= 40 ? 'from-sapphire-600 to-sapphire-400' :
    'from-amber-500 to-amber-400'

  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-white/80">{subject}</span>
        <span className="text-sm font-mono text-white/50">{percent}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
