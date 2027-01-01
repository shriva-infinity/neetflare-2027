import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AdminRoute } from "@/components/auth/AdminRoute";
import { AppShell } from "@/components/layout/AppShell";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { SubjectsPage } from "@/pages/SubjectsPage";
import { PlannerPage } from "@/pages/PlannerPage";
import { RevisionPage } from "@/pages/RevisionPage";
import { QuestionsPage } from "@/pages/QuestionsPage";
import { MockTestsPage } from "@/pages/MockTestsPage";
import { AiMentorPage } from "@/pages/AiMentorPage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { UpgradePage } from "@/pages/UpgradePage";
import { AdminDashboardPage } from "@/pages/AdminDashboardPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { PrivacyPolicyPage, TermsOfUsePage } from "@/pages/LegalPages";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsOfUsePage />} />

          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="subjects" element={<SubjectsPage />} />
            <Route path="planner" element={<PlannerPage />} />
            <Route path="revision" element={<RevisionPage />} />
            <Route path="questions" element={<QuestionsPage />} />
            <Route path="tests" element={<MockTestsPage />} />
            <Route path="mentor" element={<AiMentorPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="upgrade" element={<UpgradePage />} />
            <Route
              path="admin"
              element={
                <AdminRoute>
                  <AdminDashboardPage />
                </AdminRoute>
              }
            />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
