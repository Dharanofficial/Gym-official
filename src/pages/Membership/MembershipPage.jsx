import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Info, Minus } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import MembershipCard from '../../components/cards/MembershipCard'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import { MEMBERSHIP_COMPARISON } from '../../data/memberships'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { formatCurrency } from '../../utils/helpers'

function renderCell(val) {
  if (val === true) return <Check className="w-4 h-4 text-[#C6FF00] mx-auto" />
  if (val === false) return <Minus className="w-4 h-4 text-zinc-600 mx-auto" />
  return <span className="text-xs font-semibold text-zinc-200">{val}</span>
}

export default function MembershipPage() {
  const { plans, recordDemoPayment } = useGymData()
  const { user, isAuthenticated, updateProfile } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [billing, setBilling] = useState('monthly')
  const [selectedPlan, setSelectedPlan] = useState(null)

  const handleConfirm = () => {
    if (!selectedPlan) return
    const price = billing === 'yearly' ? selectedPlan.yearlyPrice * 12 : selectedPlan.monthlyPrice
    if (isAuthenticated) {
      const expiry = new Date()
      if (billing === 'yearly') expiry.setFullYear(expiry.getFullYear() + 1)
      else expiry.setMonth(expiry.getMonth() + 1)
      updateProfile({
        membershipPlan: selectedPlan.name,
        membershipStatus: 'Active',
        membershipExpiry: expiry.toISOString().split('T')[0],
      })
      recordDemoPayment({
        member: user.name,
        plan: `${selectedPlan.name} (${billing === 'yearly' ? 'Annual' : 'Monthly'})`,
        amount: price,
        method: 'Simulated Demo Selection',
      })
      showToast(
        `${selectedPlan.displayName} activated locally (demo mode — no real payment processed).`,
        'success',
        'Membership Updated'
      )
      setSelectedPlan(null)
      navigate('/dashboard')
    } else {
      showToast(
        `Complete demo registration to activate your ${selectedPlan.name} plan.`,
        'info',
        'One Step Left'
      )
      const chosen = selectedPlan.name
      setSelectedPlan(null)
      navigate('/register', { state: { plan: chosen } })
    }
  }

  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sample Pricing Plans"
          title="Upgrade Your"
          accentWord="Membership"
          description="Three clear tiers built to match your intensity—from essential iron access to full 24/7 bodybuilding, boxing, and 1-on-1 coaching."
          align="center"
        />

        {/* Demo Disclaimer */}
        <div className="mt-6 max-w-2xl mx-auto flex items-center justify-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-full px-4 py-2">
          <Info className="w-4 h-4 shrink-0" />
          <span>Sample pricing for demonstration only. Selecting a plan does not charge any card or process real payments.</span>
        </div>

        {/* Billing Toggle */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <div className="inline-flex items-center p-1 rounded-2xl bg-[#151515] border border-white/10">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                billing === 'monthly' ? 'bg-[#C6FF00] text-[#080808]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBilling('yearly')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all inline-flex items-center gap-2 ${
                billing === 'yearly' ? 'bg-[#C6FF00] text-[#080808]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Yearly Billing
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  billing === 'yearly' ? 'bg-[#080808] text-[#C6FF00]' : 'bg-[#C6FF00]/15 text-[#C6FF00]'
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <MembershipCard
              key={plan.id}
              plan={plan}
              billing={billing}
              onSelect={(p) => setSelectedPlan(p)}
            />
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-20">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white text-center mb-8">
            Plan <span className="text-[#C6FF00]">Comparison</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#141414]">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#0f0f0f] text-xs font-bold uppercase tracking-wider">
                  <th className="text-left px-6 py-4 text-zinc-400">Included Benefits</th>
                  <th className="px-6 py-4 text-center text-white">Basic</th>
                  <th className="px-6 py-4 text-center text-[#C6FF00] bg-[#C6FF00]/5">Premium</th>
                  <th className="px-6 py-4 text-center text-[#F44336]">Ultimate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6">
                {MEMBERSHIP_COMPARISON.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 text-zinc-200 font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-center">{renderCell(row.basic)}</td>
                    <td className="px-6 py-4 text-center bg-[#C6FF00]/[0.03]">{renderCell(row.premium)}</td>
                    <td className="px-6 py-4 text-center">{renderCell(row.ultimate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zinc-500 mt-3 text-center">
            * Supervised sparring and ring work always require head coach clearance and mandatory protective gear.
          </p>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={Boolean(selectedPlan)}
        onClose={() => setSelectedPlan(null)}
        title={`Confirm ${selectedPlan?.displayName || ''}`}
        subtitle="Demo Selection · No Real Charge"
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelectedPlan(null)}>
              Cancel
            </Button>
            <Button onClick={handleConfirm}>Confirm Plan Selection</Button>
          </>
        }
      >
        {selectedPlan && (
          <div className="space-y-4">
            <div className="bg-[#101010] border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-zinc-400">
                  {billing === 'yearly' ? 'Annual Plan (Demo)' : 'Monthly Plan (Demo)'}
                </div>
                <div className="font-display text-2xl font-bold uppercase text-white mt-0.5">
                  {selectedPlan.displayName}
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl font-extrabold text-[#C6FF00]">
                  {formatCurrency(
                    billing === 'yearly' ? selectedPlan.yearlyPrice * 12 : selectedPlan.monthlyPrice
                  )}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {billing === 'yearly' ? 'per year (sample)' : 'per month (sample)'}
                </div>
              </div>
            </div>
            <p className="text-sm text-zinc-300">
              {isAuthenticated
                ? 'Your demo member profile and payment ledger will update immediately in browser LocalStorage.'
                : 'You will be guided to the quick demo registration form to save this selected tier locally.'}
            </p>
          </div>
        )}
      </Modal>
    </div>
  )
}
