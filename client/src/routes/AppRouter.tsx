import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { AppLayout } from '@/layouts/AppLayout';

import { HomePage } from '@/pages/public/HomePage';
import { FeaturesPage } from '@/pages/public/FeaturesPage';
import { PricingPage } from '@/pages/public/PricingPage';
import { AboutPage } from '@/pages/public/AboutPage';
import { ContactPage } from '@/pages/public/ContactPage';
import { PrivacyPage, TermsPage } from '@/pages/public/LegalPages';

import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage, ResetPasswordPage } from '@/pages/auth/PasswordPages';
import { OnboardingPage } from '@/pages/auth/OnboardingPage';

import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { MyDayPage } from '@/pages/dashboard/MyDayPage';
import { AnalyticsPage } from '@/pages/dashboard/AnalyticsPage';
import { CasesPage } from '@/pages/cases/CasesPage';
import { CaseDetailPage } from '@/pages/cases/CaseDetailPage';
import { TasksPage } from '@/pages/cases/TasksPage';
import { ClientsPage } from '@/pages/clients/ClientsPage';
import { ClientDetailPage } from '@/pages/clients/ClientDetailPage';
import { HearingsPage } from '@/pages/hearings/HearingsPage';
import { DocumentVaultPage } from '@/pages/documents/DocumentVaultPage';
import { AIAssistantPage } from '@/pages/ai/AIAssistantPage';
import { DraftingStudioPage } from '@/pages/ai/DraftingStudioPage';
import { FinancePage } from '@/pages/finance/FinancePage';
import { TeamPage } from '@/pages/settings/TeamPage';
import { NotificationsPage } from '@/pages/settings/NotificationsPage';
import { SettingsPage } from '@/pages/settings/SettingsPage';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Marketing Website */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Route>

        {/* Authentication & Onboarding */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
        </Route>

        {/* Authenticated Application Workspace */}
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="my-day" element={<MyDayPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />

          <Route path="cases" element={<CasesPage />} />
          <Route path="cases/:id" element={<CaseDetailPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="clients/:id" element={<ClientDetailPage />} />
          <Route path="hearings" element={<HearingsPage />} />
          <Route path="tasks" element={<TasksPage />} />

          <Route path="documents" element={<DocumentVaultPage />} />
          <Route path="ai-assistant" element={<AIAssistantPage />} />
          <Route path="drafting" element={<DraftingStudioPage />} />

          <Route path="finance" element={<FinancePage defaultTab="overview" />} />
          <Route path="payments" element={<FinancePage defaultTab="payments" />} />
          <Route path="expenses" element={<FinancePage defaultTab="expenses" />} />

          <Route path="team" element={<TeamPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
