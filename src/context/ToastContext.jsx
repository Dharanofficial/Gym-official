import { createContext, useCallback, useContext, useState } from 'react'
import { generateId } from '../utils/helpers'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    (message, type = 'success', title = '') => {
      const id = generateId('toast')
      setToasts((prev) => [...prev.slice(-3), { id, message, type, title }])
      setTimeout(() => {
        removeToast(id)
      }, 3800)
    },
    [removeToast]
  )

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
