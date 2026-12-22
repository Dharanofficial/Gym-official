import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Lock, Mail, Phone, User } from 'lucide-react'
import InputField from '../../components/common/InputField'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { getMedia } from '../../data/media'

export default function RegisterPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { register } = useAuth()
  const { showToast } = useToast()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    plan: location.state?.plan || 'PREMIUM',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.'
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters.'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    const res = register(form)
    if (!res.ok) {
      setErrors({ email: res.error })
      return
    }
    showToast(`Welcome to MR.GYM, ${res.user.name}! Your ${res.user.membershipPlan} demo account is active.`, 'success', 'Account Created')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#080808] pt-20 flex items-stretch">
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img src={getMedia('strength')} alt="MR.GYM Strength Zone" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/35 via-[#080808]/55 to-[#080808]" />
        <div className="absolute bottom-12 left-12 right-12">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#C6FF00] mb-3">
            Build Strong · Fight Hard · Never Quit
          </div>
          <h2 className="font-display text-5xl font-extrabold uppercase text-white leading-[0.95]">
            Start Your <span className="text-[#C6FF00]">MR.GYM</span> Journey Today.
          </h2>
          <p className="text-sm text-zinc-300 mt-3 max-w-md">
            Creates a local demo profile immediately so you can explore class bookings, boxing trackers, workout analytics, and calculators.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-md">
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C6FF00]">Demo Registration</span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-1">
              Join <span className="text-[#C6FF00]">MR.GYM</span>
            </h1>
            <p className="text-xs text-zinc-400 mt-1.5">
              Stored locally in your browser only — no real payment or production credentials required.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <InputField
              id="reg-name"
              label="Full Name"
              icon={User}
              placeholder="Arjun Sharma"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={errors.name}
            />
            <InputField
              id="reg-email"
              label="Email Address"
              type="email"
              icon={Mail}
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                id="reg-phone"
                label="Phone"
                icon={Phone}
                placeholder="+91 98201 44510"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <InputField
                id="reg-plan"
                label="Selected Plan (Demo)"
                as="select"
                value={form.plan}
                onChange={(e) => setForm({ ...form, plan: e.target.value })}
                options={[
                  { value: 'BASIC', label: 'Basic (₹1,499/mo)' },
                  { value: 'PREMIUM', label: 'Premium (₹2,999/mo)' },
                  { value: 'ULTIMATE', label: 'Ultimate (₹5,499/mo)' },
                ]}
              />
            </div>
            <InputField
              id="reg-pass"
              label="Password"
              type="password"
              icon={Lock}
              placeholder="At least 6 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
            />
            <InputField
              id="reg-confirm"
              label="Confirm Password"
              type="password"
              icon={Lock}
              placeholder="Repeat password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              error={errors.confirmPassword}
            />

            <Button type="submit" fullWidth size="lg">
              Create Demo Account
            </Button>
          </form>

          <p className="text-center text-sm text-zinc-400 mt-6">
            Already have a demo account?{' '}
            <Link to="/login" className="text-[#C6FF00] font-semibold hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
