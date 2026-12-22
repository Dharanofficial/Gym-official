import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Info, Sparkles } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { ONLINE_MEMBERSHIP_PLANS } from '../../data/weightLoss'
import { formatCurrency } from '../../utils/helpers'
import { useAuth } from '../../context/AuthContext'
import { useGymData } from '../../context/GymDataContext'
import { useToast } from '../../context/ToastContext'

export default function OnlineMembershipPage() {
  const [billing, setBilling] = useState('monthly') // 'monthly' | 'quarterly' | 'yearly'
  const [selected, setSelected] = useState(null)
  const { user, isAuthenticated, updateProfile } = useAuth()
  const { recordDemoPayment } = useGymData()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const getPrice = (plan) => plan[billing] || plan.monthly
  const billingLabel = billing === 'yearly' ? '/ year' : billing === 'quarterly' ? '/ quarter' : '/ month'

  const handleConfirm = () => {
    if (!selected) return
    const amount = getPrice(selected)
    if (isAuthenticated) {
      updateProfile({ membershipPlan: `ONLINE ${selected.name}`, membershipStatus: 'Active' })
      recordDemoPayment({
        member: user.name,
        plan: `Online ${selected.name} (${billing})`,
        amount,
        method: 'Demo UPI (No Real Charge)',
      })
      showToast(`${selected.displayName} activated locally (demo).`, 'success', 'Plan Selected')
      setSelected(null)
      navigate('/member/dashboard')
    } else {
      const planName = selected.name
      setSelected(null)
      navigate('/register', { state: { plan: planName } })
    }
  }

  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Online Coaching & Academy Plans"
          title="Online"
          accentWord="Membership Plans"
          description="Sample Indian INR pricing for Online Boxing Academy & Online Weight Loss programs."
          align="center"
        />

        <div className="mt-6 max-w-2xl mx-auto flex items-center justify-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-full px-4 py-2">
          <Info className="w-4 h-4 shrink-0" />
          <span>Sample demo pricing only — no real payment is processed without a live payment gateway.</span>
        </div>

        {/* Billing Toggle: Monthly / Quarterly / Yearly */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex p-1 rounded-2xl bg-[#151515] border border-white/10">
            {[
              { id: 'monthly', label: 'Monthly' },
              { id: 'quarterly', label: 'Quarterly' },
              { id: 'yearly', label: 'Yearly (Best Value)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBilling(opt.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  billing === opt.id ? 'bg-[#C6FF00] text-[#080808]' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ONLINE_MEMBERSHIP_PLANS.map((plan) => {
            const isPopular = plan.popular
            const isCrimson = plan.accent === 'crimson'
            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 border flex flex-col justify-between ${
                  isPopular
                    ? 'bg-[#1a1f10] border-2 border-[#C6FF00] lime-border-glow'
                    : isCrimson
                      ? 'bg-[#1a1111] border-[#F44336]/45'
                      : 'bg-[#151515] border-white/10'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-4 py-1 rounded-full bg-[#C6FF00] text-[#080808] text-[10px] font-extrabold uppercase tracking-[0.2em]">
                    <Sparkles className="w-3 h-3" /> Most Popular
                  </span>
                )}
                <div>
                  <h2 className="font-display text-3xl font-extrabold uppercase text-white">{plan.displayName}</h2>
                  <p className="text-sm text-zinc-400 mt-1">{plan.tagline}</p>
                  <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-1.5">
                    <span className={`font-display text-5xl font-extrabold ${isPopular ? 'text-[#C6FF00]' : isCrimson ? 'text-[#F44336]' : 'text-white'}`}>
                      {formatCurrency(getPrice(plan))}
                    </span>
                    <span className="text-sm text-zinc-400">{billingLabel}</span>
                  </div>
                  <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isCrimson ? 'text-[#F44336]' : 'text-[#C6FF00]'}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  className="mt-8"
                  fullWidth
                  size="lg"
                  variant={isPopular ? 'primary' : isCrimson ? 'crimson' : 'secondary'}
                  onClick={() => setSelected(plan)}
                >
                  Select Plan
                </Button>
              </div>
            )
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={`Confirm ${selected?.displayName || ''}`}
        subtitle={`Billing: ${billing} · Demo mode only`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>Cancel</Button>
            <Button onClick={handleConfirm}>Confirm Selection</Button>
          </>
        }
      >
        {selected && (
          <p className="text-sm text-zinc-300">
            Selected <strong className="text-white">{selected.displayName}</strong> at{' '}
            <strong className="text-[#C6FF00]">{formatCurrency(getPrice(selected))}</strong> {billingLabel} (sample demo pricing — no real card or UPI charge).
          </p>
        )}
      </Modal>
    </div>
  )
}
