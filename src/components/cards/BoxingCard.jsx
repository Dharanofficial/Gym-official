import { motion } from 'framer-motion'
import { Clock, ShieldAlert, UserCheck } from 'lucide-react'
import Button from '../common/Button'

const TRACK_COLORS = {
  'Fitness Boxing': 'bg-[#C6FF00]/12 text-[#C6FF00] border-[#C6FF00]/30',
  Technical: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Conditioning: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'Supervised Sparring': 'bg-[#F44336]/18 text-[#F44336] border-[#F44336]/40',
}

export default function BoxingCard({ boxingClass, onBook }) {
  const isSparring = boxingClass.track === 'Supervised Sparring'

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`bg-[#181818] border rounded-2xl p-5 flex flex-col justify-between transition-colors ${
        isSparring ? 'border-[#F44336]/35 hover:border-[#F44336]/75' : 'border-white/8 hover:border-[#F44336]/45'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
              TRACK_COLORS[boxingClass.track] || TRACK_COLORS['Fitness Boxing']
            }`}
          >
            {boxingClass.track}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            {boxingClass.level}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold uppercase text-white leading-tight">
          {boxingClass.name}
        </h3>
        <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{boxingClass.desc}</p>

        <div className="mt-4 space-y-2 text-xs text-zinc-300 bg-[#121212] rounded-xl p-3 border border-white/6">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#F44336] shrink-0" />
            <span>
              {boxingClass.duration} · Coach {boxingClass.coach}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
            <span>Gear: {boxingClass.equipment}</span>
          </div>
          <div className="flex items-start gap-2">
            <UserCheck className="w-3.5 h-3.5 text-[#C6FF00] shrink-0 mt-0.5" />
            <span>{boxingClass.supervision}</span>
          </div>
        </div>
      </div>

      <Button
        variant={isSparring ? 'crimson' : 'outlineCrimson'}
        size="sm"
        fullWidth
        className="mt-4"
        onClick={() => onBook?.(boxingClass)}
      >
        {isSparring ? 'Request Supervised Slot' : 'Book Boxing Class'}
      </Button>
    </motion.article>
  )
}
