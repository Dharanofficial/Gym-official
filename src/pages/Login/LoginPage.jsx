import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Dumbbell, Lock, Mail, ShieldCheck, User } from 'lucide-react'
import InputField from '../../components/common/InputField'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { getMedia } from '../../data/media'

export default function LoginPage() {
  const { login, demoQuickLogin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('member@mrgym.club')
  const [password, setPassword] = useState('Password123!')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [forgotOpen, setForgotOpen] = useState(false)
  const [resetEmail, setResetEmail] = useState('')

  const getRoleDest = (role) => {
    if (role === 'admin') return '/admin'
    if (role === 'trainer') return '/trainer/dashboard'
    if (role === 'coach') return '/coach/dashboard'
    return '/member/dashboard'
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.')
      return
    }
    const res = login(email, password, remember)
    if (!res.ok) {
      setError(res.error)
      return
    }
    showToast(`Welcome back, ${res.user.name}!`, 'success', 'Signed In (Demo)')
    const dest = location.state?.from || getRoleDest(res.user.role)
    navigate(dest, { replace: true })
  }

  const quickEnter = (role) => {
    const user = demoQuickLogin(role)
    showToast(`Entered local demo as ${user.name} (${role}).`, 'success', 'Quick Demo Login')
    navigate(getRoleDest(role), { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#080808] pt-20 flex items-stretch">
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img src={getMedia('heroGym')} alt="MR.GYM Training" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/30 via-[#080808]/55 to-[#080808]" />
        <div className="absolute bottom-12 left-12 right-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C6FF00] mb-3">
            <Dumbbell className="w-4 h-4" /> Member &amp; Admin Portal
          </div>
          <h2 className="font-display text-5xl font-extrabold uppercase text-white leading-[0.95]">
            Track Every Rep. <span className="text-[#C6FF00]">Own Every Round.</span>
          </h2>
          <p className="text-sm text-zinc-300 mt-3 max-w-md">
            Access your training schedule, strength &amp; boxing progress analytics, BMI/calorie calculators, or test the full MR.GYM admin console.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C6FF00]">Local Demo Authentication</span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-1">
              Sign In to <span className="text-[#C6FF00]">MR.GYM</span>
            </h1>
            <p className="text-xs text-zinc-400 mt-2">
              Frontend demo only — credentials are stored locally in your browser and not meant for production security.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3.5 rounded-xl bg-[#F44336]/15 border border-[#F44336]/40 text-xs font-medium text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              id="login-email"
              label="Email Address"
              type="email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="member@mrgym.club"
            />
            <InputField
              id="login-password"
              label="Password"
              type="password"
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-[#C6FF00] w-4 h-4 rounded"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-[#C6FF00] hover:underline font-semibold cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" fullWidth size="lg">
              Sign In
            </Button>
          </form>

          {/* One-click Demo Logins */}
          <div className="mt-7 pt-6 border-t border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Instant Demo Accounts
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => quickEnter('member')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#161616] border border-[#C6FF00]/35 hover:bg-[#C6FF00]/12 text-xs font-bold uppercase text-[#C6FF00] cursor-pointer transition-colors"
              >
                <User className="w-4 h-4" />
                Demo Member
              </button>
              <button
                type="button"
                onClick={() => quickEnter('admin')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#161616] border border-[#F44336]/40 hover:bg-[#F44336]/12 text-xs font-bold uppercase text-[#F44336] cursor-pointer transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                Demo Admin
              </button>
              <button
                type="button"
                onClick={() => quickEnter('trainer')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#161616] border border-amber-400/40 hover:bg-amber-400/12 text-xs font-bold uppercase text-amber-300 cursor-pointer transition-colors"
              >
                <Dumbbell className="w-4 h-4" />
                Demo Trainer
              </button>
              <button
                type="button"
                onClick={() => quickEnter('coach')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#161616] border border-sky-400/40 hover:bg-sky-400/12 text-xs font-bold uppercase text-sky-300 cursor-pointer transition-colors"
              >
                <User className="w-4 h-4" />
                Nutrition Coach
              </button>
            </div>
            <div className="mt-3 text-[11px] text-zinc-500 space-y-0.5 bg-[#111] border border-white/6 rounded-xl p-3">
              <div>Member: <code className="text-zinc-300">member@mrgym.club</code> / <code className="text-zinc-300">Password123!</code></div>
              <div>Trainer: <code className="text-zinc-300">trainer@mrgym.club</code> / <code className="text-zinc-300">Trainer123!</code></div>
              <div>Coach: <code className="text-zinc-300">coach@mrgym.club</code> / <code className="text-zinc-300">Coach123!</code></div>
              <div>Admin: <code className="text-zinc-300">admin@mrgym.club</code> / <code className="text-zinc-300">Admin123!</code></div>
            </div>
          </div>

          <p className="text-center text-sm text-zinc-400 mt-6">
            New to MR.GYM?{' '}
            <Link to="/register" className="text-[#C6FF00] font-semibold hover:underline">
              Create demo account
            </Link>
          </p>
        </div>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Demo Password"
        subtitle="Simulated password recovery flow"
        footer={
          <>
            <Button variant="secondary" onClick={() => setForgotOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                showToast(`Simulated reset link sent to ${resetEmail || 'your email'}.`, 'info', 'Demo Notice')
                setForgotOpen(false)
                setResetEmail('')
              }}
            >
              Send Reset Link
            </Button>
          </>
        }
      >
        <p className="text-sm text-zinc-300 mb-4">
          Enter your email to preview the password reset confirmation. No real email is transmitted in this local demo.
        </p>
        <InputField
          label="Email Address"
          type="email"
          value={resetEmail}
          onChange={(e) => setResetEmail(e.target.value)}
          placeholder="member@mrgym.club"
        />
      </Modal>
    </div>
  )
}
