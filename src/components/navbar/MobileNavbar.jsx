import { AnimatePresence, motion } from 'framer-motion'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, ShieldCheck, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import Button from '../common/Button'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/online-training', label: 'Online Training Hub' },
  { to: '/online-boxing', label: 'Online Boxing Academy', accent: true },
  { to: '/online-weight-loss', label: 'Online Weight Loss' },
  { to: '/online-membership', label: 'Online Plans (INR)' },
  { to: '/about', label: 'About MR.GYM' },
  { to: '/programs', label: 'Fitness Programs' },
  { to: '/boxing', label: 'Boxing Arena', accent: true },
  { to: '/trainers', label: 'Trainers' },
  { to: '/membership', label: 'Gym Plans' },
  { to: '/schedule', label: 'Workout Schedule' },
  { to: '/contact', label: 'Contact' },
]

export default function MobileNavbar({ isOpen, onClose }) {
  const { user, isAuthenticated, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    showToast('Signed out of local demo session.', 'info', 'Logged Out')
    onClose()
    navigate('/')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-[#0e0e0e] border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="font-display text-2xl font-extrabold tracking-tight text-white">
                  MR.<span className="text-[#C6FF00]">GYM</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close menu"
                  className="p-2 rounded-xl bg-[#1a1a1a] text-zinc-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1.5">
                {LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-colors ${
                        isActive
                          ? link.accent
                            ? 'bg-[#F44336]/15 text-[#F44336]'
                            : 'bg-[#C6FF00]/12 text-[#C6FF00]'
                          : link.accent
                            ? 'text-red-300 hover:bg-white/5'
                            : 'text-zinc-200 hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              {isAuthenticated ? (
                <>
                  <NavLink
                    to={
                      user.role === 'admin'
                        ? '/admin'
                        : user.role === 'trainer'
                          ? '/trainer/dashboard'
                          : user.role === 'coach'
                            ? '/coach/dashboard'
                            : '/member/dashboard'
                    }
                    onClick={onClose}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#C6FF00] text-[#080808] text-xs font-bold uppercase tracking-wider"
                  >
                    {user.role === 'admin' ? <ShieldCheck className="w-4 h-4" /> : <LayoutDashboard className="w-4 h-4" />}
                    {user.role === 'admin'
                      ? 'Open Admin Dashboard'
                      : user.role === 'trainer'
                        ? 'Open Trainer Hub'
                        : user.role === 'coach'
                          ? 'Open Coach Hub'
                          : 'Open Member Dashboard'}
                  </NavLink>
                  <Button variant="danger" fullWidth size="sm" icon={LogOut} onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    fullWidth
                    onClick={() => {
                      onClose()
                      navigate('/register')
                    }}
                  >
                    Join MR.GYM
                  </Button>
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => {
                      onClose()
                      navigate('/login')
                    }}
                  >
                    Member Login
                  </Button>
                </>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
