import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, ChevronDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeSwitcher = () => {
  const { currentTheme, themes, switchTheme, theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themeOptions = [
    { key: 'automne', name: 'Automne', color: '#C0392B', description: 'Chaleureux et accueillant' },
    { key: 'nuit', name: 'Nuit Studieuse', color: '#34D399', description: 'Parfait pour étudier' },
    { key: 'minimaliste', name: 'Campus Minimaliste', color: '#8B5CF6', description: 'Épuré et moderne' }
  ];

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200"
        style={{ 
          backgroundColor: theme.secondary,
          color: theme.text,
          border: `1px solid ${theme.primary}20`
        }}
      >
        <Palette size={18} />
        <span className="hidden sm:block text-sm">Thème</span>
        <ChevronDown 
          size={16} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-72 rounded-xl shadow-2xl border z-50"
            style={{ 
              backgroundColor: theme.card,
              borderColor: theme.primary + '20'
            }}
          >
            <div className="p-4">
              <h3 className="font-semibold mb-3" style={{ color: theme.text }}>
                Choisir un thème
              </h3>
              
              <div className="space-y-2">
                {themeOptions.map((themeOption) => {
                  const isSelected = currentTheme === themeOption.key;
                  
                  return (
                    <motion.button
                      key={themeOption.key}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        switchTheme(themeOption.key);
                        setIsOpen(false);
                      }}
                      className={`w-full p-3 rounded-lg text-left transition-all duration-200 border ${
                        isSelected ? 'border-opacity-100' : 'border-opacity-0'
                      }`}
                      style={{
                        backgroundColor: isSelected ? theme.accent + '15' : theme.secondary + '50',
                        borderColor: isSelected ? theme.accent : 'transparent',
                        color: theme.text
                      }}
                    >
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: themeOption.color }}
                        />
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{themeOption.name}</span>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: theme.accent }}
                              />
                            )}
                          </div>
                          <p className="text-xs opacity-70 mt-1">
                            {themeOption.description}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSwitcher;