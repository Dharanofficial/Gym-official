import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ChevronDown, Dumbbell, LayoutDashboard, LogOut, Menu, ShieldCheck, User, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import MobileNavbar from './MobileNavbar'
import Button from '../common/Button'

const TRAINING_DROPDOWN = [
  { label: 'Online Training Hub', to: '/online-training', desc: 'Online Boxing + Weight Loss transformation' },
  { label: 'Online Boxing Academy', to: '/online-boxing', desc: 'Video lessons, live classes & boxing coaching' },
  { label: 'Online Weight Loss', to: '/online-weight-loss', desc: 'Workouts, assessment, Indian meal planner' },
  { label: 'Online Membership Plans', to: '/online-membership', desc: 'Starter, Pro & Elite INR plans' },
  { label: 'Gym Fitness Programs', to: '/programs', desc: '12 bodybuilding, strength & cardio tracks' },
  { label: 'Weekly Schedule', to: '/schedule', desc: 'Interactive Mon–Sun class timetable' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    showToast('Signed out of local demo session.', 'info', 'Logged Out')
    navigate('/')
  }

  const navLinkClass = ({ isActive }) =>
    `text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
      isActive ? 'text-[#C6FF00]' : 'text-zinc-300 hover:text-white'
    }`

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#C6FF00] text-[#080808] flex items-center justify-center shadow-[0_0_20px_-4px_rgba(198,255,0,0.5)] group-hover:scale-105 transition-transform">
              <Dumbbell className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="leading-none">
              <div className="font-display text-2xl font-extrabold tracking-tight text-white">
                MR.<span className="text-[#C6FF00]">GYM</span>
              </div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Fitness &amp; Boxing Club
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            {/* Training Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-white transition-colors cursor-pointer py-2"
              >
                Training
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-[#C6FF00]' : ''}`}
                />
              </button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full pt-2 w-72"
                  >
                    <div className="bg-[#121212]/98 backdrop-blur-xl border border-white/12 rounded-2xl p-2 shadow-2xl">
                      {TRAINING_DROPDOWN.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setDropdownOpen(false)}
                          className="block rounded-xl px-3.5 py-2.5 hover:bg-white/6 transition-colors group"
                        >
                          <div className="text-sm font-semibold text-white group-hover:text-[#C6FF00] transition-colors">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-zinc-400 mt-0.5">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/online-weight-loss" className={navLinkClass}>
              Weight Loss
            </NavLink>
            <NavLink to="/boxing" className={({ isActive }) =>
              `text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                isActive ? 'text-[#F44336]' : 'text-zinc-300 hover:text-[#F44336]'
              }`
            }>
              Boxing
            </NavLink>
            <NavLink to="/trainers" className={navLinkClass}>
              Trainers
            </NavLink>
            <NavLink to="/membership" className={navLinkClass}>
              Plans
            </NavLink>
            <NavLink to="/schedule" className={navLinkClass}>
              Schedule
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right Auth / CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to={
                    user.role === 'admin'
                      ? '/admin'
                      : user.role === 'trainer'
                        ? '/trainer/dashboard'
                        : user.role === 'coach'
                          ? '/coach/dashboard'
                          : '/member/dashboard'
                  }
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#181818] border border-white/12 hover:border-[#C6FF00]/60 text-xs font-semibold text-white transition-colors"
                >
                  {user.role === 'admin' ? (
                    <ShieldCheck className="w-4 h-4 text-[#F44336]" />
                  ) : (
                    <LayoutDashboard className="w-4 h-4 text-[#C6FF00]" />
                  )}
                  <span className="max-w-[110px] truncate">
                    {user.role === 'admin'
                      ? 'Admin Panel'
                      : user.role === 'trainer'
                        ? 'Trainer Hub'
                        : user.role === 'coach'
                          ? 'Coach Hub'
                          : user.name.split(' ')[0]}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Log out"
                  aria-label="Log out"
                  className="p-2 rounded-xl bg-[#181818] border border-white/10 hover:border-[#F44336]/60 text-zinc-300 hover:text-[#F44336] transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  Login
                </Link>
                <Link to="/register">
                  <Button size="sm">Join MR.GYM</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-xl bg-[#181818] border border-white/10 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <MobileNavbar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
