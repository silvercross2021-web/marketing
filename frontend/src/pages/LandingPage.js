import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Search, 
  MessageCircle, 
  Star, 
  BookOpen,
  PenTool,
  Palette,
  Code,
  Globe,
  Briefcase,
  ArrowRight,
  Users,
  Award,
  TrendingUp
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { mockServices, mockCategories } from '../mock/data';

const LandingPage = () => {
  const { theme } = useTheme();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const iconMap = {
    BookOpen,
    PenTool, 
    Palette,
    Code,
    Globe,
    Briefcase
  };

  const steps = [
    {
      icon: Search,
      title: "Cherchez",
      description: "Trouvez le talent qu'il vous faut parmi nos étudiants experts"
    },
    {
      icon: MessageCircle,
      title: "Connectez",
      description: "Discutez directement et validez les détails de votre mission"
    },
    {
      icon: Star,
      title: "Réussissez",
      description: "Évaluez le service et payez en toute sécurité"
    }
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Étudiants actifs" },
    { icon: Award, value: "1200+", label: "Services réalisés" },
    { icon: TrendingUp, value: "98%", label: "Satisfaction client" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
              style={{ 
                color: theme.text,
                fontFamily: 'Poppins, sans-serif'
              }}
            >
              La{' '}
              <span 
                className="relative"
                style={{ color: theme.accent }}
              >
                compétence
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute bottom-2 left-0 h-1 rounded-full"
                  style={{ backgroundColor: theme.accent + '40' }}
                />
              </span>
              {' '}dont vous avez besoin est déjà sur le campus.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-80"
              style={{ 
                color: theme.text,
                fontFamily: 'Inter, sans-serif'
              }}
            >
              Giga Campus connecte les étudiants pour s'entraider, apprendre et réussir ensemble.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="lg"
                onClick={() => navigate('/explorer')}
                className="px-8 py-6 text-lg font-semibold hover:scale-105 transition-transform"
                style={{ 
                  backgroundColor: theme.accent,
                  color: 'white'
                }}
              >
                Trouver un service
                <ArrowRight className="ml-2" size={20} />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => isAuthenticated ? navigate('/dashboard') : navigate('/register')}
                className="px-8 py-6 text-lg font-semibold hover:scale-105 transition-transform"
                style={{ 
                  borderColor: theme.accent,
                  color: theme.accent
                }}
              >
                Proposer mes talents
              </Button>
            </motion.div>
          </div>

          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full opacity-20"
                style={{
                  backgroundColor: theme.accent,
                  width: Math.random() * 100 + 50,
                  height: Math.random() * 100 + 50,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, Math.random() * 20 - 10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Card 
                    className="p-6 text-center hover:shadow-lg transition-all duration-300 border-0"
                    style={{ 
                      backgroundColor: theme.card,
                      boxShadow: `0 4px 20px ${theme.primary}10`
                    }}
                  >
                    <CardContent className="p-0">
                      <div 
                        className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                        style={{ backgroundColor: theme.accent + '20' }}
                      >
                        <Icon size={32} style={{ color: theme.accent }} />
                      </div>
                      <h3 
                        className="text-3xl font-bold mb-2"
                        style={{ color: theme.text }}
                      >
                        {stat.value}
                      </h3>
                      <p style={{ color: theme.text + 'cc' }}>
                        {stat.label}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4" style={{ backgroundColor: theme.secondary + '30' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ 
                color: theme.text,
                fontFamily: 'Poppins, sans-serif'
              }}
            >
              Comment ça marche ?
            </h2>
            <p 
              className="text-xl opacity-80 max-w-2xl mx-auto"
              style={{ color: theme.text }}
            >
              Un processus simple en 3 étapes pour connecter talents et besoins
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="relative mb-8">
                    <div 
                      className="w-20 h-20 rounded-full mx-auto flex items-center justify-center relative z-10"
                      style={{ backgroundColor: theme.accent }}
                    >
                      <Icon size={32} color="white" />
                    </div>
                    <div 
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-xl"
                      style={{ backgroundColor: theme.accent + '40' }}
                    />
                    <Badge 
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ 
                        backgroundColor: theme.primary,
                        color: theme.background
                      }}
                    >
                      {index + 1}
                    </Badge>
                  </div>
                  
                  <h3 
                    className="text-2xl font-bold mb-4"
                    style={{ color: theme.text }}
                  >
                    {step.title}
                  </h3>
                  
                  <p 
                    className="text-lg opacity-80"
                    style={{ color: theme.text }}
                  >
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ 
                color: theme.text,
                fontFamily: 'Poppins, sans-serif'
              }}
            >
              Services Populaires
            </h2>
            <p 
              className="text-xl opacity-80 max-w-2xl mx-auto"
              style={{ color: theme.text }}
            >
              Découvrez les talents les plus demandés sur le campus
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {mockServices.slice(0, 3).map((service, index) => (
              <motion.div
                key={service.serviceId}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card 
                  className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 overflow-hidden"
                  style={{ 
                    backgroundColor: theme.card,
                    boxShadow: `0 4px 20px ${theme.primary}10`
                  }}
                  onClick={() => navigate('/explorer')}
                >
                  <div className="relative">
                    <img
                      src={service.photos[0]}
                      alt={service.titre}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge style={{ backgroundColor: theme.accent, color: 'white' }}>
                        {service.categorie}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 
                      className="text-xl font-bold mb-2 group-hover:opacity-80 transition-opacity"
                      style={{ color: theme.text }}
                    >
                      {service.titre}
                    </h3>
                    
                    <p 
                      className="opacity-80 mb-4 line-clamp-2"
                      style={{ color: theme.text }}
                    >
                      {service.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span 
                        className="text-lg font-bold"
                        style={{ color: theme.accent }}
                      >
                        {service.prix} {service.devise}
                      </span>
                      
                      <div className="flex items-center space-x-1">
                        <Star size={16} fill={theme.accent} color={theme.accent} />
                        <span style={{ color: theme.text }}>
                          {service.avis.length > 0 ? service.avis[0].note : '5.0'}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              onClick={() => navigate('/explorer')}
              className="px-8 py-6 text-lg font-semibold hover:scale-105 transition-transform"
              style={{ 
                backgroundColor: theme.accent,
                color: 'white'
              }}
            >
              Voir tous les services
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 px-4" style={{ backgroundColor: theme.secondary + '30' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: theme.accent + '20' }}
              >
                <Search size={32} style={{ color: theme.accent }} />
              </div>
              
              <h3 
                className="text-3xl font-bold mb-4"
                style={{ color: theme.text }}
              >
                Pour les Clients
              </h3>
              
              <p 
                className="text-xl opacity-80 mb-6"
                style={{ color: theme.text }}
              >
                Trouvez de l'aide pour tout, tout de suite.
              </p>
              
              <ul className="space-y-3">
                {[
                  'Accès à des centaines de talents étudiants',
                  'Prix abordables et transparents', 
                  'Communication directe avec les prestataires',
                  'Paiement sécurisé et garanties'
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                    style={{ color: theme.text }}
                  >
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: theme.accent + '20' }}
              >
                <Briefcase size={32} style={{ color: theme.accent }} />
              </div>
              
              <h3 
                className="text-3xl font-bold mb-4"
                style={{ color: theme.text }}
              >
                Pour les Giggers
              </h3>
              
              <p 
                className="text-xl opacity-80 mb-6"
                style={{ color: theme.text }}
              >
                Monétisez vos talents, quand et comme vous voulez.
              </p>
              
              <ul className="space-y-3">
                {[
                  'Créez votre profil et vos offres gratuitement',
                  'Fixez vos propres prix et disponibilités',
                  'Développez votre réseau professionnel',
                  'Gagnez de l\'argent pendant vos études'
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                    style={{ color: theme.text }}
                  >
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ 
                color: theme.text,
                fontFamily: 'Poppins, sans-serif'
              }}
            >
              Rejoignez la Révolution
            </h2>
            
            <p 
              className="text-xl opacity-80 mb-10 max-w-2xl mx-auto"
              style={{ color: theme.text }}
            >
              Faites partie de la communauté étudiante la plus dynamique et entraidez-vous pour réussir ensemble.
            </p>
            
            <Button
              size="lg"
              onClick={() => navigate('/register')}
              className="px-12 py-6 text-xl font-semibold hover:scale-105 transition-transform"
              style={{ 
                backgroundColor: theme.accent,
                color: 'white'
              }}
            >
              Commencer maintenant
              <ArrowRight className="ml-3" size={24} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;