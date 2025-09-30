import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Search, 
  MessageCircle, 
  User, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Briefcase,
  FileText
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import ThemeSwitcher from './ThemeSwitcher';

const Navigation = () => {
  const { user, logout, isAuthenticated, isCustomer, isGigger, isAdmin } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = isAuthenticated ? (
    isCustomer ? [
      { label: 'Explorer', href: '/explorer', icon: Search },
      { label: 'Mes Demandes', href: '/my-requests', icon: FileText }
    ] : isGigger ? [
      { label: 'Mes Services', href: '/my-services', icon: Briefcase },
      { label: 'Mes Missions', href: '/my-missions', icon: FileText }
    ] : isAdmin ? [
      { label: 'Dashboard Admin', href: '/admin', icon: Settings }
    ] : []
  ) : [
    { label: 'Explorer', href: '/explorer', icon: Search }
  ];

  return (
    <nav 
      className="sticky top-0 z-40 w-full backdrop-blur-lg border-b"
      style={{ 
        backgroundColor: `${theme.background}dd`,
        borderColor: theme.primary + '20'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: theme.accent }}
            >
              <span className="text-white font-bold text-lg">GC</span>
            </motion.div>
            <span 
              className="hidden md:block text-xl font-bold"
              style={{ color: theme.text }}
            >
              Giga Campus
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'font-semibold' 
                      : 'hover:scale-105'
                  }`}
                  style={{
                    color: isActive ? theme.accent : theme.text,
                    backgroundColor: isActive ? theme.accent + '15' : 'transparent'
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <ThemeSwitcher />
            
            {isAuthenticated ? (
              <>
                {/* Messages Icon */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative p-2 rounded-lg transition-colors"
                  style={{ 
                    backgroundColor: theme.secondary,
                    color: theme.text 
                  }}
                  onClick={() => navigate('/messages')}
                >
                  <MessageCircle size={20} />
                  <Badge 
                    className="absolute -top-1 -right-1 text-xs"
                    style={{ 
                      backgroundColor: theme.accent,
                      color: 'white' 
                    }}
                  >
                    2
                  </Badge>
                </motion.button>

                {/* Profile Dropdown */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 p-2 rounded-lg transition-colors"
                    style={{ 
                      backgroundColor: theme.secondary,
                      color: theme.text 
                    }}
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                  >
                    <img
                      src={user.profile?.photoUrl}
                      alt="Profile"
                      className="w-8 h-8 rounded-full border-2"
                      style={{ borderColor: theme.accent }}
                    />
                  </motion.button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl border"
                        style={{ 
                          backgroundColor: theme.card,
                          borderColor: theme.primary + '20'
                        }}
                      >
                        <div className="p-4 border-b" style={{ borderColor: theme.primary + '20' }}>
                          <p className="font-semibold" style={{ color: theme.text }}>
                            {user.prenom} {user.nom}
                          </p>
                          <p className="text-sm opacity-75" style={{ color: theme.text }}>
                            {user.email}
                          </p>
                        </div>
                        
                        <div className="p-2">
                          <Link
                            to="/dashboard"
                            className="flex items-center space-x-2 w-full p-2 rounded-lg transition-colors hover:opacity-75"
                            style={{ color: theme.text }}
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <User size={16} />
                            <span>Tableau de bord</span>
                          </Link>
                          
                          <Link
                            to="/settings"
                            className="flex items-center space-x-2 w-full p-2 rounded-lg transition-colors hover:opacity-75"
                            style={{ color: theme.text }}
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <Settings size={16} />
                            <span>Paramètres</span>
                          </Link>
                          
                          <button
                            onClick={handleLogout}
                            className="flex items-center space-x-2 w-full p-2 rounded-lg transition-colors hover:opacity-75"
                            style={{ color: theme.accent }}
                          >
                            <LogOut size={16} />
                            <span>Déconnexion</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate('/login')}
                  className="hidden sm:flex"
                  style={{ color: theme.text }}
                >
                  Connexion
                </Button>
                <Button
                  onClick={() => navigate('/register')}
                  style={{ 
                    backgroundColor: theme.accent,
                    color: 'white'
                  }}
                  className="hover:opacity-90"
                >
                  Inscription
                </Button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg"
              style={{ color: theme.text }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t"
            style={{ 
              backgroundColor: theme.card,
              borderColor: theme.primary + '20'
            }}
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="flex items-center space-x-3 p-3 rounded-lg transition-colors"
                    style={{ 
                      color: theme.text,
                      backgroundColor: theme.secondary + '50'
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {!isAuthenticated && (
                <div className="pt-4 border-t" style={{ borderColor: theme.primary + '20' }}>
                  <Link
                    to="/login"
                    className="block p-3 rounded-lg text-center transition-colors"
                    style={{ 
                      color: theme.text,
                      backgroundColor: theme.secondary 
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;