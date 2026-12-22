import { motion } from 'framer-motion'
import { Check, Sparkles, X } from 'lucide-react'
import { formatCurrency } from '../../utils/helpers'
import Button from '../common/Button'

export default function MembershipCard({ plan, billing = 'monthly', onSelect }) {
  const price = billing === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice
  const isPopular = plan.popular
  const isCrimson = plan.accent === 'crimson'

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.22 }}
      className={`relative rounded-3xl p-7 flex flex-col justify-between transition-all ${
        isPopular
          ? 'bg-[#1a1f10] border-2 border-[#C6FF00] lime-border-glow lg:scale-[1.03]'
          : isCrimson
            ? 'bg-[#191212] border border-[#F44336]/40 hover:border-[#F44336]'
            : 'bg-[#181818] border border-white/10 hover:border-white/25'
      }`}
    >
      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#C6FF00] text-[#080808] text-[10px] font-extrabold uppercase tracking-[0.2em] shadow-lg">
          <Sparkles className="w-3 h-3" />
          Most Popular
        </div>
      )}

      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">
            {plan.displayName}
          </h3>
        </div>
        <p className="text-sm text-zinc-400 mt-1.5">{plan.tagline}</p>

        <div className="mt-6 pb-6 border-b border-white/10">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-display text-5xl font-extrabold ${
                isPopular ? 'text-[#C6FF00]' : isCrimson ? 'text-[#F44336]' : 'text-white'
              }`}
            >
              {formatCurrency(price)}
            </span>
            <span className="text-sm text-zinc-400">/ month</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">
            {billing === 'yearly'
              ? `Billed ${formatCurrency(price * 12)}/year (sample demo pricing)`
              : 'Billed monthly · Sample demo pricing'}
          </p>
        </div>

        <ul className="mt-6 space-y-3">
          {plan.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-200">
              <Check
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  isCrimson ? 'text-[#F44336]' : 'text-[#C6FF00]'
                }`}
              />
              <span>{feat}</span>
            </li>
          ))}
          {(plan.notIncluded || []).map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-600 line-through">
              <X className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <Button
        fullWidth
        size="lg"
        variant={isPopular ? 'primary' : isCrimson ? 'crimson' : 'secondary'}
        className="mt-8"
        onClick={() => onSelect?.(plan, billing)}
      >
        Choose {plan.name}
      </Button>
    </motion.div>
  )
}
