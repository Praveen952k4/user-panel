
import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';
import { apiService, LoginRequest, RegisterRequest } from '@/services/apiService';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  sessionToken: string;
  expiresAt: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isSessionValid: () => boolean;
  isAuthenticated: boolean;
  showGuide: boolean;
  setShowGuide: (show: boolean) => void;
  triggerGuideOnLogin: () => void;
}

interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  // Generate secure session token
  const generateSessionToken = (): string => {
    return btoa(Math.random().toString(36).substr(2) + Date.now().toString(36));
  };

  // Check if current session is valid
  const isSessionValid = (): boolean => {
    if (!user || !user.sessionToken || !user.expiresAt) {
      return false;
    }
    return Date.now() < user.expiresAt;
  };

  // Trigger guide on fresh login
  const triggerGuideOnLogin = () => {
    setShowGuide(true);
  };

  // Clear expired sessions
  const clearExpiredSession = () => {
    if (user && !isSessionValid()) {
      console.log('Session expired, clearing user data');
      setUser(null);
      localStorage.removeItem('user');
      localStorage.removeItem('cart');
      localStorage.removeItem('authToken');
      setShowGuide(false);
      toast.error('Session expired. Please login again.');
    }
  };

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('user');
    const authToken = localStorage.getItem('authToken');
    
    if (storedUser && authToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.expiresAt && Date.now() < parsedUser.expiresAt) {
          setUser(parsedUser);
          // Do NOT trigger guide on page refresh - only on fresh login
          setShowGuide(false);
        } else {
          // Session expired
          localStorage.removeItem('user');
          localStorage.removeItem('cart');
          localStorage.removeItem('authToken');
        }
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('authToken');
      }
    }
    setIsLoading(false);

    // Set up session validation interval
    const sessionCheckInterval = setInterval(clearExpiredSession, 60000); // Check every minute

    return () => clearInterval(sessionCheckInterval);
  }, [user]);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // For now, use mock login - replace with actual API call
      const credentials: LoginRequest = { email, password };
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate secure session
      const sessionToken = generateSessionToken();
      const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24 hours
      
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: email,
        phone: '+91 9876543210',
        sessionToken,
        expiresAt
      };
      
      setUser(mockUser);
      
      // Store with secure session data
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('authToken', sessionToken);
      
      // Always trigger guide on successful login
      setShowGuide(true);
      
      toast.success('Login successful!');
      return true;
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Login failed. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    try {
      const registerData: RegisterRequest = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        password: userData.password,
      };
      
      // For now, use mock registration - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const sessionToken = generateSessionToken();
      const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24 hours
      
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        sessionToken,
        expiresAt
      };
      
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('authToken', sessionToken);
      
      // Always trigger guide on successful registration
      setShowGuide(true);
      
      toast.success('Registration successful!');
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Registration failed. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Call logout API
      await apiService.logout();
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      // Clear all user data regardless of API response
      setUser(null);
      setShowGuide(false);
      localStorage.removeItem('user');
      localStorage.removeItem('cart');
      localStorage.removeItem('authToken');
      
      // Clear any other sensitive data
      sessionStorage.clear();
      
      toast.success('Logged out successfully');
      console.log('User logged out, session cleared');
    }
  };

  const isAuthenticated = user !== null && isSessionValid();

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      register, 
      logout, 
      isLoading, 
      isSessionValid,
      isAuthenticated,
      showGuide,
      setShowGuide,
      triggerGuideOnLogin
    }}>
      {children}
    </AuthContext.Provider>
  );
};
