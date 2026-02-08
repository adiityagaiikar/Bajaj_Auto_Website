import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/contexts/AuthContext';
import ErrorBoundary from '@/components/ErrorBoundary';
import { Skeleton } from '@/components/ui/Skeleton';

import PublicLayout from '@/layouts/PublicLayout';
import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';

import ProtectedRoute from '@/components/ProtectedRoute';
import AdminRoute from '@/components/AdminRoute';

const PageLoader = () => (
  <div className="min-h-[400px] flex items-center justify-center p-8">
    <div className="space-y-4 w-full max-w-md">
      <Skeleton className="h-8 w-3/4 mx-auto" />
      <Skeleton className="h-48 w-full" />
    </div>
  </div>
);

const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Scooters = lazy(() => import('@/pages/Scooters'));
const ScooterDetails = lazy(() => import('@/pages/ScooterDetails'));
const TestRide = lazy(() => import('@/pages/TestRide'));
const Contact = lazy(() => import('@/pages/Contact'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('@/pages/TermsConditions'));
const Checkout = lazy(() => import('@/pages/Checkout'));

const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const AdminLogin = lazy(() => import('@/pages/auth/AdminLogin'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/auth/ResetPassword'));

const UserDashboard = lazy(() => import('@/pages/dashboard/UserDashboard'));
const AdminDashboard = lazy(() => import('@/pages/dashboard/AdminDashboard'));

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route
                path="/"
                element={
                  <PublicLayout>
                    <Home />
                  </PublicLayout>
                }
              />
              <Route
                path="/about"
                element={
                  <PublicLayout>
                    <About />
                  </PublicLayout>
                }
              />
              <Route
                path="/scooters"
                element={
                  <PublicLayout>
                    <Scooters />
                  </PublicLayout>
                }
              />
              <Route
                path="/scooters/:slug"
                element={
                  <PublicLayout>
                    <ScooterDetails />
                  </PublicLayout>
                }
              />
              <Route
                path="/test-ride"
                element={
                  <PublicLayout>
                    <TestRide />
                  </PublicLayout>
                }
              />
              <Route
                path="/contact"
                element={
                  <PublicLayout>
                    <Contact />
                  </PublicLayout>
                }
              />
              <Route
                path="/privacy-policy"
                element={
                  <PublicLayout>
                    <PrivacyPolicy />
                  </PublicLayout>
                }
              />
              <Route
                path="/terms-conditions"
                element={
                  <PublicLayout>
                    <TermsConditions />
                  </PublicLayout>
                }
              />

              <Route
                path="/login"
                element={
                  <AuthLayout title="Login" subtitle="Welcome back to Ramani Bajaj">
                    <Login />
                  </AuthLayout>
                }
              />
              <Route
                path="/register"
                element={
                  <AuthLayout title="Create account" subtitle="Join Ramani Bajaj">
                    <Register />
                  </AuthLayout>
                }
              />
              <Route
                path="/admin/login"
                element={
                  <AuthLayout title="Admin Login" subtitle="Authorized access only">
                    <AdminLogin />
                  </AuthLayout>
                }
              />
              <Route
                path="/forgot-password"
                element={
                  <AuthLayout title="Forgot password" subtitle="We will send you a reset link">
                    <ForgotPassword />
                  </AuthLayout>
                }
              />
              <Route
                path="/reset-password/:token"
                element={
                  <AuthLayout title="Reset password" subtitle="Enter your new password">
                    <ResetPassword />
                  </AuthLayout>
                }
              />

              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <PublicLayout>
                      <Checkout />
                    </PublicLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout>
                      <UserDashboard />
                    </DashboardLayout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  <AdminRoute>
                    <DashboardLayout>
                      <AdminDashboard />
                    </DashboardLayout>
                  </AdminRoute>
                }
              />
            </Routes>
          </Suspense>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(var(--card))',
                color: 'hsl(var(--card-foreground))',
                border: '1px solid hsl(var(--border))',
              },
            }}
          />
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
