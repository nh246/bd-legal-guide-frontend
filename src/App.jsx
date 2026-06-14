import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useUser, useAuth } from '@clerk/clerk-react';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { adminEmail } from './clerk';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ChatPage from './pages/ChatPage';
import PricingPage from './pages/PricingPage';
import DashboardPage from './pages/DashboardPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminOverview from './pages/admin/AdminOverview';
import AdminUsers from './pages/admin/AdminUsers';
import AdminQueries from './pages/admin/AdminQueries';

const AdminRoute = ({ children }) => {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-legal-dark">
        <div className="animate-pulse-ring w-12 h-12 rounded-full bg-primary-500"></div>
      </div>
    );
  }

  if (user?.primaryEmailAddress?.emailAddress !== adminEmail) {
    return <Navigate to="/chat" replace />;
  }

  return children;
};

// Redirects signed-in users away from /login and / to /chat
const AuthRedirect = () => {
  const { isSignedIn, isLoaded } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoaded) return;

    // If signed in and on login page or landing page, redirect to chat
    if (isSignedIn && (location.pathname === '/login' || location.pathname === '/')) {
      navigate('/chat', { replace: true });
    }
  }, [isSignedIn, isLoaded, location.pathname, navigate]);

  return null;
};

function App() {
  return (
    <div className="min-h-screen bg-legal-dark text-legal-text">
      <AuthRedirect />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/pricing" element={<PricingPage />} />

          <Route path="/chat" element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/admin/overview" replace />} />
            <Route path="overview" element={<AdminOverview />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="queries" element={<AdminQueries />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;