import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../mock/data';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('gigacampus_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock authentication
      const foundUser = mockUsers.find(u => u.email === email);
      if (foundUser && password) { // Simple mock validation
        const userSession = {
          id: foundUser.id,
          nom: foundUser.nom,
          prenom: foundUser.prenom,
          email: foundUser.email,
          campus: foundUser.campus,
          role: foundUser.role,
          profile: foundUser.profile
        };
        setUser(userSession);
        localStorage.setItem('gigacampus_user', JSON.stringify(userSession));
        return { success: true };
      }
      return { success: false, error: 'Email ou mot de passe incorrect' };
    } catch (error) {
      return { success: false, error: 'Erreur de connexion' };
    }
  };

  const register = async (userData) => {
    try {
      // Mock registration
      const existingUser = mockUsers.find(u => u.email === userData.email);
      if (existingUser) {
        return { success: false, error: 'Cet email est déjà utilisé' };
      }

      const newUser = {
        id: `user${Date.now()}`,
        nom: userData.nom,
        prenom: userData.prenom,
        email: userData.email,
        passwordHash: `hashed_${userData.password}`,
        campus: userData.campus,
        role: userData.role,
        profile: {
          photoUrl: userData.role === 'Gigger' 
            ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
            : "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
          bio: "",
          competences: [],
          note: 0,
          nbAvis: 0
        }
      };

      // Add to mock data (in real app, this would go to backend)
      mockUsers.push(newUser);

      const userSession = {
        id: newUser.id,
        nom: newUser.nom,
        prenom: newUser.prenom,
        email: newUser.email,
        campus: newUser.campus,
        role: newUser.role,
        profile: newUser.profile
      };

      setUser(userSession);
      localStorage.setItem('gigacampus_user', JSON.stringify(userSession));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Erreur lors de l\'inscription' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('gigacampus_user');
  };

  const updateProfile = (profileData) => {
    const updatedUser = { ...user, profile: { ...user.profile, ...profileData } };
    setUser(updatedUser);
    localStorage.setItem('gigacampus_user', JSON.stringify(updatedUser));
    
    // Update in mock data
    const userIndex = mockUsers.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      mockUsers[userIndex] = { ...mockUsers[userIndex], profile: updatedUser.profile };
    }
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isCustomer: user?.role === 'Customer',
    isGigger: user?.role === 'Gigger', 
    isAdmin: user?.role === 'Admin'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};