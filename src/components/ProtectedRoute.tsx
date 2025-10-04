
import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isLoading, isSessionValid, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    // Check session validity on route change
    if (user && !isSessionValid()) {
      console.log('Invalid session detected, logging out');
      logout();
    }
  }, [user, isSessionValid, logout, location.pathname]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4 shadow-lg"></div>
          <p className="text-secondary font-medium">Loading your session...</p>
        </div>
      </div>
    );
  }

  // If no user or invalid session, redirect to login
  if (!user || !isSessionValid()) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
