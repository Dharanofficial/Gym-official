import { motion } from 'framer-motion'
import { Award, Instagram, Linkedin, Star, Twitter } from 'lucide-react'
import { getMedia } from '../../data/media'
import Button from '../common/Button'

export default function TrainerCard({ trainer, onViewProfile, onBook }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22 }}
      className="group bg-[#181818] border border-white/8 hover:border-[#C6FF00]/40 rounded-2xl overflow-hidden flex flex-col transition-colors"
    >
      <div className="relative aspect-[4/4] overflow-hidden bg-[#111]">
        <img
          src={getMedia(trainer.imageKey)}
          alt={trainer.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/20" />
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-xs font-bold text-[#C6FF00]">
          <Star className="w-3.5 h-3.5 fill-[#C6FF00]" />
          {Number(trainer.rating).toFixed(1)}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
            {trainer.category.replace(/s$/, '')}
          </span>
          <span className="text-xs font-semibold text-zinc-200 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
            {trainer.experience} yrs exp
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-2xl font-bold uppercase text-white">{trainer.name}</h3>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C6FF00] mt-0.5">{trainer.role}</p>
        <p className="text-sm text-zinc-400 mt-3 leading-relaxed line-clamp-2 flex-1">{trainer.bio}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(trainer.certifications || []).slice(0, 2).map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#121212] border border-white/8 text-[10px] font-medium text-zinc-300"
            >
              <Award className="w-3 h-3 text-[#C6FF00]" />
              {cert}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-white/8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <a
              href={trainer.social?.instagram || 'https://instagram.com'}
              target="_blank"
              rel="noreferrer"
              aria-label={`${trainer.name} Instagram`}
              className="w-7 h-7 rounded-lg bg-[#121212] border border-white/10 hover:border-[#C6FF00] text-zinc-400 hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href={trainer.social?.twitter || 'https://x.com'}
              target="_blank"
              rel="noreferrer"
              aria-label={`${trainer.name} X`}
              className="w-7 h-7 rounded-lg bg-[#121212] border border-white/10 hover:border-[#C6FF00] text-zinc-400 hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a
              href={trainer.social?.linkedin || 'https://linkedin.com'}
              target="_blank"
              rel="noreferrer"
              aria-label={`${trainer.name} LinkedIn`}
              className="w-7 h-7 rounded-lg bg-[#121212] border border-white/10 hover:border-[#C6FF00] text-zinc-400 hover:text-[#C6FF00] flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onViewProfile?.(trainer)}
              className="text-xs font-semibold text-zinc-300 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Profile
            </button>
            <Button size="sm" onClick={() => onBook?.(trainer)}>
              Consult
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
