import { motion } from 'framer-motion'
import { cn } from '../../utils/helpers'

export default function StatisticsCard({
  label,
  value,
  subtext,
  trend,
  icon: Icon,
  accent = 'lime',
  className = '',
}) {
  const accentStyles = {
    lime: 'bg-[#C6FF00]/12 text-[#C6FF00] border-[#C6FF00]/20',
    crimson: 'bg-[#F44336]/12 text-[#F44336] border-[#F44336]/25',
    blue: 'bg-sky-500/12 text-sky-400 border-sky-500/20',
    amber: 'bg-amber-500/12 text-amber-400 border-amber-500/20',
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'bg-[#181818] border border-white/8 hover:border-white/18 rounded-2xl p-5 flex flex-col gap-3 transition-colors',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{label}</span>
        {Icon && (
          <div className={cn('w-9 h-9 rounded-xl border flex items-center justify-center shrink-0', accentStyles[accent] || accentStyles.lime)}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>
      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none">
        {value}
      </div>
      {(subtext || trend) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          {subtext && <span className="text-zinc-400">{subtext}</span>}
          {trend && (
            <span
              className={cn(
                'font-semibold px-2 py-0.5 rounded-full',
                trend.startsWith('-') ? 'bg-[#F44336]/15 text-[#F44336]' : 'bg-[#C6FF00]/12 text-[#C6FF00]'
              )}
            >
              {trend}
            </span>
          )}
        </div>
      )}
    </motion.div>
  )
}
