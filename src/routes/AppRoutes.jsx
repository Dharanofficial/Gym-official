import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ProtectedRoute from '../components/common/ProtectedRoute'

const HomePage = lazy(() => import('../pages/Home/HomePage'))
const AboutPage = lazy(() => import('../pages/About/AboutPage'))
const ProgramsPage = lazy(() => import('../pages/Programs/ProgramsPage'))
const BoxingPage = lazy(() => import('../pages/Boxing/BoxingPage'))
const AdvancedTrainingPage = lazy(() => import('../pages/AdvancedTraining/AdvancedTrainingPage'))
const TrainersPage = lazy(() => import('../pages/Trainers/TrainersPage'))
const MembershipPage = lazy(() => import('../pages/Membership/MembershipPage'))
const SchedulePage = lazy(() => import('../pages/Schedule/SchedulePage'))
const ContactPage = lazy(() => import('../pages/Contact/ContactPage'))
const LoginPage = lazy(() => import('../pages/Login/LoginPage'))
const RegisterPage = lazy(() => import('../pages/Register/RegisterPage'))
const MemberDashboard = lazy(() => import('../pages/MemberDashboard/MemberDashboard'))
const AdminDashboard = lazy(() => import('../pages/AdminDashboard/AdminDashboard'))
const TrainerDashboard = lazy(() => import('../pages/TrainerDashboard/TrainerDashboard'))
const CoachDashboard = lazy(() => import('../pages/CoachDashboard/CoachDashboard'))
const OnlineTrainingHub = lazy(() => import('../pages/Online/OnlineTrainingHub'))
const OnlineBoxingPage = lazy(() => import('../pages/Online/OnlineBoxingPage'))
const OnlineWeightLossPage = lazy(() => import('../pages/Online/OnlineWeightLossPage'))
const OnlineMembershipPage = lazy(() => import('../pages/Online/OnlineMembershipPage'))

function PageFallback() {
  return (
    <div className="min-h-[65vh] bg-[#080808] flex flex-col items-center justify-center gap-3 text-zinc-400">
      <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-[#C6FF00] animate-spin" />
      <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-zinc-400">
        Loading MR.GYM...
      </span>
    </div>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          {/* Public Site */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/boxing" element={<BoxingPage />} />
            <Route path="/advanced-training" element={<AdvancedTrainingPage />} />
            <Route path="/trainers" element={<TrainersPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Online Platform Public Routes */}
            <Route path="/online-training" element={<OnlineTrainingHub />} />
            <Route path="/online-boxing" element={<OnlineBoxingPage />} />
            <Route path="/online-boxing/programs" element={<OnlineBoxingPage initialSection="online-programs" />} />
            <Route path="/online-boxing/lessons" element={<OnlineBoxingPage initialSection="video-lessons" />} />
            <Route path="/online-boxing/live-classes" element={<OnlineBoxingPage initialSection="live-classes" />} />
            <Route path="/online-weight-loss" element={<OnlineWeightLossPage />} />
            <Route path="/online-weight-loss/programs" element={<OnlineWeightLossPage initialSection="wl-programs" />} />
            <Route path="/online-weight-loss/nutrition" element={<OnlineWeightLossPage initialSection="nutrition" />} />
            <Route path="/online-weight-loss/coaching" element={<OnlineWeightLossPage initialSection="coaching" />} />
            <Route path="/online-membership" element={<OnlineMembershipPage />} />
          </Route>

          {/* Member Dashboard Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'trainer', 'coach']}>
                <MemberDashboard initialTab="overview" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/dashboard"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'trainer', 'coach']}>
                <MemberDashboard initialTab="overview" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/boxing"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'trainer']}>
                <MemberDashboard initialTab="boxing" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/weight-loss"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'coach']}>
                <MemberDashboard initialTab="progress" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/workouts"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'trainer']}>
                <MemberDashboard initialTab="workouts" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/meal-planner"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'coach']}>
                <MemberDashboard initialTab="tools" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/progress"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'coach']}>
                <MemberDashboard initialTab="progress" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/bookings"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'trainer']}>
                <MemberDashboard initialTab="overview" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/member/profile"
            element={
              <ProtectedRoute allowedRoles={['member', 'admin', 'trainer', 'coach']}>
                <MemberDashboard initialTab="profile" />
              </ProtectedRoute>
            }
          />

          {/* Trainer & Nutrition Coach Dashboards */}
          <Route
            path="/trainer/dashboard"
            element={
              <ProtectedRoute allowedRoles={['trainer', 'admin']}>
                <TrainerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/coach/dashboard"
            element={
              <ProtectedRoute allowedRoles={['coach', 'admin']}>
                <CoachDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard initialTab="overview" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/online-programs"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard initialTab="programs" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/boxing-classes"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard initialTab="boxing" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/weight-loss"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard initialTab="programs" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/members"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard initialTab="members" />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  )
}
