
import React, { createContext, useContext, useEffect } from 'react';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Always use light theme - enforce your specific color palette
    document.documentElement.classList.remove('dark');
    
    // Ensure body background is pure white
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.color = '#2e4052';
  }, []);

  const toggleDarkMode = () => {
    // Do nothing - dark mode is disabled
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode: false, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};
