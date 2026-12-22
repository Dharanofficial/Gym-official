import ErrorBoundary from './components/common/ErrorBoundary'
import AppRoutes from './routes/AppRoutes'
import ToastNotification from './components/common/ToastNotification'

export default function App() {
  return (
    <ErrorBoundary>
      <AppRoutes />
      <ToastNotification />
    </ErrorBoundary>
  )
}
