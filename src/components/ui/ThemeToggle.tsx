import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      className="relative h-10 w-10 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300"
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, rotate: -45 }}
          animate={{ 
            opacity: theme === 'light' ? 1 : 0,
            rotate: theme === 'light' ? 0 : -45,
            y: theme === 'light' ? 0 : 10,
          }}
          transition={{ duration: 0.3 }}
        >
          <Moon size={20} className="absolute" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, rotate: 45 }}
          animate={{ 
            opacity: theme === 'dark' ? 1 : 0,
            rotate: theme === 'dark' ? 0 : 45,
            y: theme === 'dark' ? 0 : -10,
          }}
          transition={{ duration: 0.3 }}
        >
          <Sun size={20} className="absolute" />
        </motion.div>
      </div>
    </motion.button>
  );
};