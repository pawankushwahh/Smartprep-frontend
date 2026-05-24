export default function ResourceCard({ resource, index = 0 }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover p-4 flex items-start gap-4 group animate-fade-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Icon */}
      <div className="w-10 h-10 rounded-xl bg-sapphire-600/10 border border-sapphire-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-sapphire-600/20 transition-colors">
        <svg className="w-5 h-5 text-sapphire-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-white text-sm leading-snug group-hover:text-sapphire-300 transition-colors">
          {resource.title}
        </h4>
        <p className="text-xs text-white/40 mt-1">{resource.source}</p>
      </div>

      {/* Arrow */}
      <svg className="w-4 h-4 text-white/20 group-hover:text-sapphire-400 transition-colors flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  )
}
