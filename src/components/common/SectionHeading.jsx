import { cn } from '../../utils/helpers'

export default function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  align = 'left',
  accent = 'lime',
  className = '',
}) {
  const colorClass = accent === 'crimson' ? 'text-[#F44336]' : 'text-[#C6FF00]'
  const barClass = accent === 'crimson' ? 'bg-[#F44336]' : 'bg-[#C6FF00]'

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] mb-3',
            colorClass,
            align === 'center' && 'justify-center'
          )}
        >
          <span className={cn('w-6 h-0.5 rounded-full', barClass)} />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] text-white tracking-tight">
        {title}{' '}
        {accentWord && <span className={colorClass}>{accentWord}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </div>
  )
}
