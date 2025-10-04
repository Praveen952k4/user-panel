
import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import LoginComponent from '@/components/LoginPage';
import RegisterComponent from '@/components/RegisterPage';

type AuthMode = 'login' | 'register';

const LoginPage: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const { user, isLoading, isSessionValid } = useAuth();
  const navigate = useNavigate();

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4 shadow-lg"></div>
          <p className="text-secondary font-medium">Checking your session...</p>
        </div>
      </div>
    );
  }

  // If user is already logged in with valid session, redirect to products
  if (user && isSessionValid()) {
    return <Navigate to="/products" replace />;
  }

  const handleLoginSuccess = () => {
    // Redirect to products page after successful login
    navigate('/products', { replace: true });
  };

  return authMode === 'login' ? (
    <LoginComponent 
      onSwitchToRegister={() => setAuthMode('register')}
      onLoginSuccess={handleLoginSuccess}
    />
  ) : (
    <RegisterComponent 
      onSwitchToLogin={() => setAuthMode('login')}
      onRegisterSuccess={handleLoginSuccess}
    />
  );
};

export default LoginPage;
