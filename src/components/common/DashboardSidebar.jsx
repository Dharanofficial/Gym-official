import { Dumbbell, LogOut, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { cn } from '../../utils/helpers'

export default function DashboardSidebar({
  items = [],
  activeKey,
  onSelect,
  title = 'Member Hub',
  accent = 'lime',
  isOpenMobile = false,
  onCloseMobile,
}) {
  const { logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    showToast('Signed out of local demo session.', 'info', 'Logged Out')
    navigate('/')
  }

  const activeStyle =
    accent === 'crimson'
      ? 'bg-[#F44336]/15 text-[#F44336] border-[#F44336]/30'
      : 'bg-[#C6FF00]/12 text-[#C6FF00] border-[#C6FF00]/30'

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0e0e0e] border-r border-white/8 p-4 w-64">
      <div className="flex items-center justify-between px-2 py-2 pb-5 border-b border-white/8">
        <Link to="/" className="flex items-center gap-2.5">
          <div
            className={cn(
              'w-9 h-9 rounded-xl flex items-center justify-center text-[#080808]',
              accent === 'crimson' ? 'bg-[#F44336] text-white' : 'bg-[#C6FF00]'
            )}
          >
            <Dumbbell className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="leading-none">
            <div className="font-display text-xl font-extrabold text-white">
              MR.<span className={accent === 'crimson' ? 'text-[#F44336]' : 'text-[#C6FF00]'}>GYM</span>
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 mt-0.5">
              {title}
            </div>
          </div>
        </Link>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="mt-4 flex-1 overflow-y-auto space-y-1 no-scrollbar">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeKey === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onSelect?.(item.key)
                onCloseMobile?.()
              }}
              className={cn(
                'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors border cursor-pointer text-left',
                isActive
                  ? activeStyle
                  : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/5'
              )}
            >
              {Icon && <Icon className="w-4 h-4 shrink-0" />}
              <span className="truncate">{item.label}</span>
              {item.badge !== undefined && (
                <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white/8 text-zinc-300">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      <div className="pt-4 border-t border-white/8 space-y-2">
        <Link
          to="/"
          className="block text-center text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white py-2 rounded-xl hover:bg-white/5 transition-colors"
        >
          ← Back to Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen">{sidebarContent}</aside>
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div onClick={onCloseMobile} className="fixed inset-0 bg-black/80 backdrop-blur-sm" />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  )
}
