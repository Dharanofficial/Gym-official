import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from './Button'

export default function HeroSection({
  image,
  eyebrow,
  title,
  accentText,
  description,
  primaryCta = { label: 'Join MR.GYM', to: '/register' },
  secondaryCta = { label: 'Explore Programs', to: '/programs' },
  stats = [],
  accent = 'lime',
  minHeight = 'min-h-[92vh]',
}) {
  const accentColor = accent === 'crimson' ? 'text-[#F44336]' : 'text-[#C6FF00]'
  const badgeStyle =
    accent === 'crimson'
      ? 'border-[#F44336]/40 bg-[#F44336]/12 text-[#F44336]'
      : 'border-[#C6FF00]/40 bg-[#C6FF00]/12 text-[#C6FF00]'

  return (
    <section className={`relative ${minHeight} flex items-center overflow-hidden pt-20`}>
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />
      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/78 to-[#080808]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
      <div
        className={`absolute -bottom-32 -left-24 w-96 h-96 rounded-full blur-[130px] pointer-events-none ${
          accent === 'crimson' ? 'bg-[#F44336]/20' : 'bg-[#C6FF00]/15'
        }`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="max-w-3xl">
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-[0.22em] mb-6 ${badgeStyle}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${accent === 'crimson' ? 'bg-[#F44336]' : 'bg-[#C6FF00]'}`} />
              {eyebrow}
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-5xl sm:text-6xl lg:text-[82px] font-extrabold uppercase leading-[0.9] tracking-tight text-white"
          >
            {title}
            {accentText && (
              <>
                <br />
                <span className={`${accentColor} ${accent === 'crimson' ? 'text-crimson-glow' : 'text-lime-glow'}`}>
                  {accentText}
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {primaryCta && (
              <Link to={primaryCta.to}>
                <Button size="lg" variant={accent === 'crimson' ? 'crimson' : 'primary'} icon={ArrowRight} iconPosition="right">
                  {primaryCta.label}
                </Button>
              </Link>
            )}
            {secondaryCta && (
              <Link to={secondaryCta.to}>
                <Button size="lg" variant={accent === 'crimson' ? 'outlineCrimson' : 'outline'}>
                  {secondaryCta.label}
                </Button>
              </Link>
            )}
          </motion.div>

          {stats.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl pt-8 border-t border-white/12"
            >
              {stats.map((item) => (
                <div key={item.label}>
                  <div className={`font-display text-3xl sm:text-4xl font-extrabold ${accentColor}`}>
                    {item.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-zinc-400 mt-1">{item.label}</div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
