import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Toaster } from './components/ui/toaster';
import Navigation from './components/Navigation';
import LoadingScreen from './components/LoadingScreen';
import SplashScreen from './components/SplashScreen';
import LandingPage from './pages/LandingPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import './App.css';

const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(false);
  const { isLoading: authLoading } = useAuth();

  useEffect(() => {
    // Only show loading/splash on first visit
    const hasVisited = sessionStorage.getItem('hasVisited');
    if (!hasVisited) {
      sessionStorage.setItem('hasVisited', 'true');
    } else {
      setIsLoading(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setShowSplash(true);
  };

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
        )}
        {showSplash && (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>

      {!isLoading && !showSplash && (
        <>
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/explorer" element={<div className="min-h-screen flex items-center justify-center text-2xl">Page Explorer - En construction</div>} />
              <Route path="/dashboard" element={<div className="min-h-screen flex items-center justify-center text-2xl">Dashboard - En construction</div>} />
              <Route path="/my-requests" element={<div className="min-h-screen flex items-center justify-center text-2xl">Mes Demandes - En construction</div>} />
              <Route path="/my-services" element={<div className="min-h-screen flex items-center justify-center text-2xl">Mes Services - En construction</div>} />
              <Route path="/my-missions" element={<div className="min-h-screen flex items-center justify-center text-2xl">Mes Missions - En construction</div>} />
              <Route path="/messages" element={<div className="min-h-screen flex items-center justify-center text-2xl">Messages - En construction</div>} />
              <Route path="/admin" element={<div className="min-h-screen flex items-center justify-center text-2xl">Admin Dashboard - En construction</div>} />
              <Route path="/settings" element={<div className="min-h-screen flex items-center justify-center text-2xl">Paramètres - En construction</div>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Toaster />
        </>
      )}
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;