const priorityConfig = {
  high:   { label: 'High Priority', cls: 'badge-high',   icon: '🔴', barCls: 'bg-rose-500' },
  medium: { label: 'Medium',        cls: 'badge-medium', icon: '🟡', barCls: 'bg-amber-500' },
  low:    { label: 'Low Priority',  cls: 'badge-low',    icon: '🟢', barCls: 'bg-mint-500' },
}

export default function TopicCard({ topic, index = 0 }) {
  const p = priorityConfig[topic.priority] || priorityConfig.medium

  return (
    <div
      className="card-hover p-5 animate-fade-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-display font-semibold text-white text-base leading-snug flex-1">
          {topic.name}
        </h3>
        <span className={p.cls}>{p.icon} {p.label}</span>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 text-sm text-white/40">
        {topic.subject && (
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sapphire-400 inline-block" />
            {topic.subject}
          </span>
        )}
        {topic.timeEst && (
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {topic.timeEst}
          </span>
        )}
      </div>

      {/* Priority bar */}
      <div className="mt-4 h-0.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full ${p.barCls} rounded-full transition-all duration-500`}
          style={{ width: topic.priority === 'high' ? '90%' : topic.priority === 'medium' ? '55%' : '25%' }}
        />
      </div>
    </div>
  )
}
