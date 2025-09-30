import React, { createContext, useContext, useState, useEffect } from 'react';
import { themes } from '../mock/data';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('automne');

  useEffect(() => {
    // Load saved theme
    const savedTheme = localStorage.getItem('gigacampus_theme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    // Apply theme CSS variables
    const theme = themes[currentTheme];
    const root = document.documentElement;
    
    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-secondary', theme.secondary);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-text', theme.text);
    root.style.setProperty('--theme-background', theme.background);
    root.style.setProperty('--theme-card', theme.card);

    // Add theme class to body
    document.body.className = `theme-${currentTheme}`;
  }, [currentTheme]);

  const switchTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('gigacampus_theme', themeName);
    }
  };

  const value = {
    currentTheme,
    theme: themes[currentTheme],
    themes,
    switchTheme
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};