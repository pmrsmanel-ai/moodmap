
import { Routes, Route } from 'react-router-dom'

import PublicLayout from '../layouts/PublicLayout'
import DashboardLayout from '../layouts/DashboardLayout'

import ProtectedRoute from './ProtectedRoute'

import LandingPage from '../pages/public/LandingPage'
import AboutPage from '../pages/public/AboutPage'
import PrivacyPage from '../pages/public/PrivacyPage'

import AuthPlaceholderPage from '../pages/auth/AuthPlaceholderPage'
import LoginPage from '../pages/auth/LoginPage'
import RegisterPage from '../pages/auth/RegisterPage'
import InitialScreeningPage from '../pages/auth/InitialScreeningPage'
import AuthCallbackPage from '../pages/auth/AuthCallbackPage'

import DashboardPage from '../pages/dashboard/DashboardPage'
import ProfilePage from '../pages/dashboard/ProfilePage'
import LearnPage from '../pages/dashboard/LearnPage'
import RestPage from '../pages/dashboard/RestPage'
import ProgressPage from '../pages/dashboard/ProgressPage'
import RewardsPage from '../pages/dashboard/RewardsPage'
import KonsulPage from '../pages/dashboard/KonsulPage'
import QuestPage from '../pages/dashboard/QuestPage'

import FeaturePlaceholder from '../components/common/FeaturePlaceholder'

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background px-5">
      <FeaturePlaceholder
        title="404 - Halaman Tidak Ditemukan"
        description="Halaman yang kamu cari tidak tersedia. Silakan kembali ke halaman utama MOODMAP."
      />
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route element={<PublicLayout />}>

        <Route path="/" element={<LandingPage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/privacy" element={<PrivacyPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route path="/auth/callback" element={<AuthCallbackPage />} />

        <Route
          path="/forgot-password"
          element={
            <AuthPlaceholderPage
              title="Lupa Password?"
              description="Fitur pemulihan password akan dibangun pada PHASE 2."
            />
          }
        />

        <Route
          path="/reset-password"
          element={
            <AuthPlaceholderPage
              title="Reset Password"
              description="Halaman pengaturan ulang password akan dibangun pada PHASE 2."
            />
          }
        />

      </Route>

      {/* PROTECTED ROUTES */}
      <Route element={<ProtectedRoute />}>

        <Route path="/screening" element={<InitialScreeningPage />} />

        <Route element={<DashboardLayout />}>

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          {/* MOODY LEARN */}
          <Route
            path="/learn"
            element={<LearnPage />}
          />

          <Route
            path="/learn/:slug"
            element={<LearnPage />}
          />

          {/* MOODY QUEST */}
          <Route
            path="/quest"
            element={<QuestPage />}
          />

          {/* MOODY REST */}
          <Route
            path="/rest"
            element={<RestPage />}
          />

          {/* MOODY KONSUL */}
          <Route
            path="/konsul"
            element={<KonsulPage />}
          />

          {/* PROGRESS */}
          <Route
  path="/progress"
  element={<ProgressPage />}
/>

          {/* REWARDS */}
          <Route
  path="/rewards"
  element={<RewardsPage />}
/>

          {/* PROFILE */}
          <Route
            path="/profile"
            element={<ProfilePage />}
          />

        </Route>
      </Route>

      {/* NOT FOUND */}
      <Route
        path="*"
        element={<NotFoundPage />}
      />

    </Routes>
  )
}






