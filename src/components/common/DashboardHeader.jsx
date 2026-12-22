import { Bell, Menu } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function DashboardHeader({ title, subtitle, onOpenMenu, onActionClick, actionLabel, accent = 'lime' }) {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 bg-[#080808]/90 backdrop-blur-lg border-b border-white/8 px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open menu"
          className="lg:hidden p-2 rounded-xl bg-[#181818] border border-white/10 text-white cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white leading-none truncate">
            {title}
          </h1>
          {subtitle && <p className="text-xs text-zinc-400 truncate mt-0.5">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {actionLabel && (
          <button
            type="button"
            onClick={onActionClick}
            className={`hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
              accent === 'crimson'
                ? 'bg-[#F44336] text-white hover:bg-[#ff5649]'
                : 'bg-[#C6FF00] text-[#080808] hover:bg-[#d5ff33]'
            }`}
          >
            {actionLabel}
          </button>
        )}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#151515] border border-white/8">
          <Bell className="w-4 h-4 text-[#C6FF00]" />
          <span className="text-[11px] font-medium text-zinc-300">Demo Mode</span>
        </div>
        {user && (
          <div className="flex items-center gap-2.5 pl-2 border-l border-white/10">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-9 h-9 rounded-xl object-cover border border-white/15"
            />
            <div className="hidden sm:block leading-tight">
              <div className="text-xs font-bold text-white">{user.name}</div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                {user.role === 'admin' ? 'Club Admin' : `${user.membershipPlan} Member`}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
