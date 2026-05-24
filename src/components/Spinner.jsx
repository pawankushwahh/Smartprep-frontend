export default function Spinner({ size = 'md', text = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-[3px]',
  }
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`${sizes[size]} rounded-full border-white/10 border-t-sapphire-500 animate-spin`}
      />
      {text && <p className="text-sm text-white/40 font-body">{text}</p>}
    </div>
  )
}
