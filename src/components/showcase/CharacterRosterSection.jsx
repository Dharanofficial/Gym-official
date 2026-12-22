import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { getMedia } from '../../data/media'

const ROSTER = [
  {
    id: 'kairo',
    name: 'Kairo Vance',
    role: 'Hero Fitness Athlete',
    imageKey: 'charKairo',
    accent: 'lime',
    bio: 'Flagship physique athlete wearing the matte black MR.GYM sleeveless compression kit with electric lime seams.',
    highlights: ['Hypertrophy & Aesthetics', 'Progressive Strength', 'Athletic Conditioning'],
    to: '/advanced-training',
    cta: 'Fitness Tracks',
  },
  {
    id: 'rafael',
    name: 'Rafael Cruz',
    role: 'Male Boxing Athlete',
    imageKey: 'charRafael',
    accent: 'crimson',
    bio: 'Technical striker in black & crimson boxing gear focused on sharp guard discipline, footwork, and combination power.',
    highlights: ['Technical Boxing', 'Heavy Bag Output', 'Defensive Movement'],
    to: '/boxing',
    cta: 'Boxing Academy',
  },
  {
    id: 'nadia',
    name: 'Nadia Sato',
    role: 'Female Boxing Athlete',
    imageKey: 'charNadia',
    accent: 'lime',
    bio: 'Explosive combat-fitness specialist sporting black & electric lime gloves, razor speed, and balanced ring poise.',
    highlights: ['Boxing HIIT', 'Speed & Cadence', 'Non-Contact Conditioning'],
    to: '/boxing',
    cta: 'Boxing Fitness',
  },
  {
    id: 'darius',
    name: 'Darius Stone',
    role: 'Veteran Boxing Coach',
    imageKey: 'charDarius',
    accent: 'crimson',
    bio: 'Seasoned cornerman in MR.GYM coaching vest with curved focus mitts supervising safe fundamentals and ring IQ.',
    highlights: ['Supervised Mitt Work', 'Ringside Safety', 'Fighter Development'],
    to: '/trainers',
    cta: 'Meet Coaches',
  },
]

export default function CharacterRosterSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#0b0b0b] border-y border-white/8" data-reveal>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Original MR.GYM Identity"
            title="Meet Our"
            accentWord="Signature Athletes"
            description="Four original anime-realistic CGI characters crafted specifically for the MR.GYM brand—combining cinematic human realism with sharp athletic identity."
          />
          <Link to="/register" className="shrink-0">
            <Button variant="outline" icon={ArrowRight} iconPosition="right">
              Join Their Club
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROSTER.map((char) => {
            const isCrimson = char.accent === 'crimson'
            return (
              <motion.article
                key={char.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.22 }}
                className={`group bg-[#151515] border rounded-2xl overflow-hidden flex flex-col transition-colors ${
                  isCrimson
                    ? 'border-white/8 hover:border-[#F44336]/55'
                    : 'border-white/8 hover:border-[#C6FF00]/55'
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#0e0e10]">
                  <img
                    src={getMedia(char.imageKey)}
                    alt={`${char.name} — ${char.role}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-black/20" />
                  <span
                    className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                      isCrimson
                        ? 'bg-black/70 text-[#F44336] border-[#F44336]/40'
                        : 'bg-black/70 text-[#C6FF00] border-[#C6FF00]/40'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {char.role}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                    {char.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed flex-1">{char.bio}</p>

                  <ul className="mt-4 space-y-1.5 text-xs text-zinc-200">
                    {char.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${isCrimson ? 'text-[#F44336]' : 'text-[#C6FF00]'}`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={char.to} className="mt-5 block">
                    <Button
                      size="sm"
                      fullWidth
                      variant={isCrimson ? 'outlineCrimson' : 'secondary'}
                      className={
                        isCrimson
                          ? ''
                          : 'group-hover:bg-[#C6FF00] group-hover:text-[#080808] group-hover:border-[#C6FF00]'
                      }
                    >
                      {char.cta}
                    </Button>
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
