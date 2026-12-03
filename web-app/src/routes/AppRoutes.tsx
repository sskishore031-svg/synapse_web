import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../layouts/AppShell';
import { AuthLayout } from '../layouts/AuthLayout';
import { ProtectedRoute, PublicOnlyRoute } from './ProtectedRoute';
import { CardSkeleton } from '../components/ui';

const DesignSystemPage = lazy(() =>
  import('../pages/DesignSystemPage').then((m) => ({ default: m.DesignSystemPage }))
);
const DashboardPage = lazy(() =>
  import('../pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const WelcomePage = lazy(() =>
  import('../pages/auth/WelcomePage').then((m) => ({ default: m.WelcomePage }))
);
const LoginPage = lazy(() =>
  import('../pages/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const SignUpPage = lazy(() =>
  import('../pages/auth/SignUpPage').then((m) => ({ default: m.SignUpPage }))
);
const ForgotPasswordPage = lazy(() =>
  import('../pages/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage }))
);
const ResetPasswordPage = lazy(() =>
  import('../pages/auth/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage }))
);
const ProfileSetupPage = lazy(() =>
  import('../pages/auth/ProfileSetupPage').then((m) => ({ default: m.ProfileSetupPage }))
);
const LearnPage = lazy(() =>
  import('../pages/learn/LearnPage').then((m) => ({ default: m.LearnPage }))
);
const SubjectDetailPage = lazy(() =>
  import('../pages/learn/SubjectDetailPage').then((m) => ({ default: m.SubjectDetailPage }))
);
const LessonReaderPage = lazy(() =>
  import('../pages/learn/LessonReaderPage').then((m) => ({ default: m.LessonReaderPage }))
);
const QuizHubPage = lazy(() =>
  import('../pages/quiz/QuizHubPage').then((m) => ({ default: m.QuizHubPage }))
);
const QuizAttemptPage = lazy(() =>
  import('../pages/quiz/QuizAttemptPage').then((m) => ({ default: m.QuizAttemptPage }))
);
const MistakeVaultPage = lazy(() =>
  import('../pages/quiz/MistakeVaultPage').then((m) => ({ default: m.MistakeVaultPage }))
);
const NotesPage = lazy(() =>
  import('../pages/notes/NotesPage').then((m) => ({ default: m.NotesPage }))
);
const AiTutorPage = lazy(() =>
  import('../pages/tutor/AiTutorPage').then((m) => ({ default: m.AiTutorPage }))
);
const FlashcardsPage = lazy(() =>
  import('../pages/tools/FlashcardsPage').then((m) => ({ default: m.FlashcardsPage }))
);
const BrainMapPage = lazy(() =>
  import('../pages/tools/BrainMapPage').then((m) => ({ default: m.BrainMapPage }))
);
const AnalyticsPage = lazy(() =>
  import('../pages/profile/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage }))
);
const AchievementsPage = lazy(() =>
  import('../pages/profile/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const NotificationsPage = lazy(() =>
  import('../pages/profile/NotificationsPage').then((m) => ({ default: m.NotificationsPage }))
);
const ProfilePage = lazy(() =>
  import('../pages/profile/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const SettingsPage = lazy(() =>
  import('../pages/profile/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

function RouteFallback() {
  return (
    <div className="space-y-4 py-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public-only Auth Flow (redirects to /home if already signed in) */}
          <Route element={<PublicOnlyRoute />}>
            <Route element={<AuthLayout />}>
              <Route path="/welcome" element={<WelcomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
            </Route>
          </Route>

          {/* Protected Onboarding Setup */}
          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route element={<AuthLayout />}>
              <Route path="/setup-profile" element={<ProfileSetupPage />} />
            </Route>
          </Route>

          {/* Protected Student Workspace */}
          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/design-system" element={<DesignSystemPage />} />

              <Route path="/home" element={<DashboardPage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/learn/:subjectId" element={<SubjectDetailPage />} />
              <Route path="/learn/:subjectId/lesson/:chapterId" element={<LessonReaderPage />} />
              <Route path="/quiz" element={<QuizHubPage />} />
              <Route path="/quiz/:subjectId/:chapterId" element={<QuizAttemptPage />} />
              <Route path="/mistake-vault" element={<MistakeVaultPage />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/ai-tutor" element={<AiTutorPage />} />
              <Route path="/flashcards" element={<FlashcardsPage />} />
              <Route path="/brainmap" element={<BrainMapPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
