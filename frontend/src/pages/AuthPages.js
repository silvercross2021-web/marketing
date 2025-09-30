import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Eye, EyeOff, ArrowLeft, Users, Briefcase } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { toast } from '../hooks/use-toast';

export const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast({ 
        title: "Erreur", 
        description: "Veuillez remplir tous les champs",
        variant: "destructive" 
      });
      return;
    }

    setIsLoading(true);
    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      toast({ 
        title: "Connexion réussie", 
        description: "Bienvenue sur Giga Campus !" 
      });
      navigate('/dashboard');
    } else {
      toast({ 
        title: "Erreur de connexion", 
        description: result.error,
        variant: "destructive" 
      });
    }
    setIsLoading(false);
  };

  const demoCredentials = [
    { email: 'kablan@email.com', role: 'Gigger', name: 'Kablan (Gigger)' },
    { email: 'mahou@email.com', role: 'Customer', name: 'Mahou (Customer)' },
    { email: 'admin@gigacampus.com', role: 'Admin', name: 'Admin' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: theme.background }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl" style={{ backgroundColor: theme.card }}>
          <CardHeader className="text-center pb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: theme.accent }}
            >
              <span className="text-2xl font-bold text-white">GC</span>
            </motion.div>
            
            <CardTitle className="text-2xl font-bold" style={{ color: theme.text }}>
              Connexion
            </CardTitle>
            <p style={{ color: theme.text + 'cc' }}>
              Bon retour sur Giga Campus !
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" style={{ color: theme.text }}>Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  style={{ 
                    backgroundColor: theme.secondary,
                    borderColor: theme.primary + '30',
                    color: theme.text
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: theme.text }}>Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Votre mot de passe"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    style={{ 
                      backgroundColor: theme.secondary,
                      borderColor: theme.primary + '30',
                      color: theme.text
                    }}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ color: theme.text + 'cc' }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-6 text-lg font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: theme.accent, color: 'white' }}
              >
                {isLoading ? 'Connexion...' : 'Se connecter'}
              </Button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: theme.secondary + '50' }}>
              <p className="text-sm font-medium mb-2" style={{ color: theme.text }}>
                Comptes de démonstration :
              </p>
              <div className="space-y-2">
                {demoCredentials.map((cred, index) => (
                  <button
                    key={index}
                    onClick={() => setFormData({ email: cred.email, password: 'demo123' })}
                    className="w-full text-left p-2 rounded hover:opacity-75 transition-opacity"
                    style={{ backgroundColor: theme.card }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm" style={{ color: theme.text }}>
                        {cred.name}
                      </span>
                      <Badge 
                        size="sm"
                        style={{ 
                          backgroundColor: theme.accent + '20',
                          color: theme.accent 
                        }}
                      >
                        {cred.role}
                      </Badge>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 text-center">
              <p style={{ color: theme.text + 'cc' }}>
                Pas encore de compte ?{' '}
                <Link 
                  to="/register" 
                  className="font-semibold hover:underline"
                  style={{ color: theme.accent }}
                >
                  S'inscrire
                </Link>
              </p>
            </div>

            <div className="mt-4 text-center">
              <Link 
                to="/"
                className="inline-flex items-center space-x-2 text-sm hover:underline"
                style={{ color: theme.text + 'cc' }}
              >
                <ArrowLeft size={16} />
                <span>Retour à l'accueil</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export const RegisterPage = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    campus: '',
    role: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { nom, prenom, email, password, campus, role } = formData;
    
    if (!nom || !prenom || !email || !password || !campus || !role) {
      toast({ 
        title: "Erreur", 
        description: "Veuillez remplir tous les champs",
        variant: "destructive" 
      });
      return;
    }

    if (password.length < 6) {
      toast({ 
        title: "Erreur", 
        description: "Le mot de passe doit contenir au moins 6 caractères",
        variant: "destructive" 
      });
      return;
    }

    setIsLoading(true);
    const result = await register(formData);
    
    if (result.success) {
      toast({ 
        title: "Inscription réussie", 
        description: "Bienvenue sur Giga Campus !" 
      });
      navigate('/dashboard');
    } else {
      toast({ 
        title: "Erreur d'inscription", 
        description: result.error,
        variant: "destructive" 
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8" style={{ backgroundColor: theme.background }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl" style={{ backgroundColor: theme.card }}>
          <CardHeader className="text-center pb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: theme.accent }}
            >
              <span className="text-2xl font-bold text-white">GC</span>
            </motion.div>
            
            <CardTitle className="text-2xl font-bold" style={{ color: theme.text }}>
              Inscription
            </CardTitle>
            <p style={{ color: theme.text + 'cc' }}>
              Rejoignez la communauté Giga Campus
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="prenom" style={{ color: theme.text }}>Prénom</Label>
                  <Input
                    id="prenom"
                    placeholder="Votre prénom"
                    value={formData.prenom}
                    onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                    style={{ 
                      backgroundColor: theme.secondary,
                      borderColor: theme.primary + '30',
                      color: theme.text
                    }}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="nom" style={{ color: theme.text }}>Nom</Label>
                  <Input
                    id="nom"
                    placeholder="Votre nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({...formData, nom: e.target.value})}
                    style={{ 
                      backgroundColor: theme.secondary,
                      borderColor: theme.primary + '30',
                      color: theme.text
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" style={{ color: theme.text }}>Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  style={{ 
                    backgroundColor: theme.secondary,
                    borderColor: theme.primary + '30',
                    color: theme.text
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="campus" style={{ color: theme.text }}>Université/Campus</Label>
                <Input
                  id="campus"
                  placeholder="Ex: IIT, Université de Cocody..."
                  value={formData.campus}
                  onChange={(e) => setFormData({...formData, campus: e.target.value})}
                  style={{ 
                    backgroundColor: theme.secondary,
                    borderColor: theme.primary + '30',
                    color: theme.text
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: theme.text }}>Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Au moins 6 caractères"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    style={{ 
                      backgroundColor: theme.secondary,
                      borderColor: theme.primary + '30',
                      color: theme.text
                    }}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ color: theme.text + 'cc' }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-3">
                <Label style={{ color: theme.text }}>Quel est votre objectif principal ?</Label>
                
                <div className="grid grid-cols-1 gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormData({...formData, role: 'Customer'})}
                    className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                      formData.role === 'Customer' ? 'border-opacity-100' : 'border-opacity-20'
                    }`}
                    style={{
                      backgroundColor: formData.role === 'Customer' ? theme.accent + '15' : theme.secondary + '50',
                      borderColor: formData.role === 'Customer' ? theme.accent : theme.primary + '30',
                      color: theme.text
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: theme.accent + '20' }}
                      >
                        <Users size={24} style={{ color: theme.accent }} />
                      </div>
                      <div>
                        <h3 className="font-semibold">Je cherche principalement un service</h3>
                        <p className="text-sm opacity-75">Trouver de l'aide pour mes projets et études</p>
                      </div>
                    </div>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormData({...formData, role: 'Gigger'})}
                    className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                      formData.role === 'Gigger' ? 'border-opacity-100' : 'border-opacity-20'
                    }`}
                    style={{
                      backgroundColor: formData.role === 'Gigger' ? theme.accent + '15' : theme.secondary + '50',
                      borderColor: formData.role === 'Gigger' ? theme.accent : theme.primary + '30',
                      color: theme.text
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: theme.accent + '20' }}
                      >
                        <Briefcase size={24} style={{ color: theme.accent }} />
                      </div>
                      <div>
                        <h3 className="font-semibold">Je souhaite proposer mes services</h3>
                        <p className="text-sm opacity-75">Monétiser mes talents et compétences</p>
                      </div>
                    </div>
                  </motion.button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-6 text-lg font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: theme.accent, color: 'white' }}
              >
                {isLoading ? 'Inscription...' : 'Créer mon compte'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p style={{ color: theme.text + 'cc' }}>
                Déjà un compte ?{' '}
                <Link 
                  to="/login" 
                  className="font-semibold hover:underline"
                  style={{ color: theme.accent }}
                >
                  Se connecter
                </Link>
              </p>
            </div>

            <div className="mt-4 text-center">
              <Link 
                to="/"
                className="inline-flex items-center space-x-2 text-sm hover:underline"
                style={{ color: theme.text + 'cc' }}
              >
                <ArrowLeft size={16} />
                <span>Retour à l'accueil</span>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};