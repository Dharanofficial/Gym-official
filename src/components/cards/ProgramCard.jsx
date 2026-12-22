import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, Flame } from 'lucide-react'
import { getMedia } from '../../data/media'
import Button from '../common/Button'

const LEVEL_STYLES = {
  Beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Intermediate: 'bg-[#C6FF00]/15 text-[#C6FF00] border-[#C6FF00]/30',
  Advanced: 'bg-[#F44336]/15 text-[#F44336] border-[#F44336]/30',
}

export default function ProgramCard({ program, onExplore }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22 }}
      className="group bg-[#181818] border border-white/8 hover:border-[#C6FF00]/45 rounded-2xl overflow-hidden flex flex-col transition-colors"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#101010]">
        <img
          src={getMedia(program.imageKey)}
          alt={program.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/30" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
            {program.category}
          </span>
        </div>
        <span
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm ${
            LEVEL_STYLES[program.level] || LEVEL_STYLES.Intermediate
          }`}
        >
          {program.level}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-[#C6FF00] transition-colors">
          {program.name}
        </h3>
        <p className="text-sm text-zinc-400 mt-2 leading-relaxed line-clamp-2 flex-1">
          {program.shortDesc}
        </p>

        <div className="mt-4 pt-4 border-t border-white/8 flex items-center justify-between text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#C6FF00]" />
            {program.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#F44336]" />
            {program.caloriesBurn}
          </span>
        </div>

        <Button
          variant="secondary"
          size="sm"
          fullWidth
          icon={ArrowUpRight}
          iconPosition="right"
          className="mt-4 group-hover:bg-[#C6FF00] group-hover:text-[#080808] group-hover:border-[#C6FF00]"
          onClick={() => onExplore?.(program)}
        >
          Explore Program
        </Button>
      </div>
    </motion.article>
  )
}
