import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const STYLES = {
  success: {
    icon: CheckCircle2,
    border: 'border-[#C6FF00]/40',
    iconColor: 'text-[#C6FF00]',
  },
  error: {
    icon: XCircle,
    border: 'border-[#F44336]/50',
    iconColor: 'text-[#F44336]',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-amber-400/50',
    iconColor: 'text-amber-400',
  },
  info: {
    icon: Info,
    border: 'border-sky-400/40',
    iconColor: 'text-sky-400',
  },
}

export default function ToastNotification() {
  const { toasts, removeToast } = useToast()

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const cfg = STYLES[toast.type] || STYLES.success
          const Icon = cfg.icon
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-start gap-3 bg-[#171717]/95 backdrop-blur-md border ${cfg.border} rounded-xl p-4 shadow-2xl`}
            >
              <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${cfg.iconColor}`} />
              <div className="flex-1 min-w-0">
                {toast.title && (
                  <p className="text-xs font-bold uppercase tracking-wider text-white mb-0.5">{toast.title}</p>
                )}
                <p className="text-sm text-zinc-200 leading-snug">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
