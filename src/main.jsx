import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { GymDataProvider } from './context/GymDataContext'
import { OnlinePlatformProvider } from './context/OnlinePlatformContext'
import { ToastProvider } from './context/ToastContext'
import './styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <AuthProvider>
            <GymDataProvider>
              <OnlinePlatformProvider>
                <App />
              </OnlinePlatformProvider>
            </GymDataProvider>
          </AuthProvider>
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>
)
