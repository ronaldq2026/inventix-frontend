'use client';

import { useAuth } from '@/contexts/auth-context';
import LoginPage from '@/components/login-page';
import DashboardPage from '@/components/dashboard-page';

export default function Home() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return <DashboardPage />;
}
