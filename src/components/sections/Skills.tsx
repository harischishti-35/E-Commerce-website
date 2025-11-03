// src/components/sections/Skills.tsx

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/skills';

// --- 1. IMPORT ICON SETS ---
// We import the most common sets for tech logos
import * as SiIcons from 'react-icons/si';
import * as FaIcons from 'react-icons/fa';
import * as DiIcons from 'react-icons/di';

// --- 2. CREATE A DYNAMIC ICON MAP ---
// This lets us render an icon by just using its string name (e.g., "SiReact")
const iconMap: { [key: string]: React.ElementType } = {
  ...SiIcons,
  ...FaIcons,
  ...DiIcons,
};

// --- 3. HELPER COMPONENT to render the icon ---
const SkillIcon = ({ iconName }: { iconName?: string }) => {
  if (!iconName || !iconMap[iconName]) {
    // Return a default placeholder if icon not found
    return <FaIcons.FaCode size={32} className="text-gray-400" />;
  }
  const IconComponent = iconMap[iconName];
  return <IconComponent size={32} className="text-primary-500" />;
};

// --- 4. YOUR MAIN COMPONENT (Modified) ---
export const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const categories = [
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' },
    { id: 'tools', name: 'Tools' },
    { id: 'other', name: 'Other' },
  ];

  // --- Animation Variants ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }, // Stagger the pop-in
    },
  };

  // NEW animation for each badge (pop-in)
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4" ref={ref}>
        {/* --- SECTION TITLE (Unchanged) --- */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title relative inline-block">
            My Skills
            <span className="absolute bottom-0 left-0 w-full h-1 bg-primary-500 transform -translate-y-2"></span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-4">
            Here are some of the technologies and tools I've been working with.
          </p>
        </motion.div>

        {/* --- CATEGORY CARDS (Grid Layout) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
                {category.name}
              </h3>

              {/* --- SKILL BADGES GRID --- */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="flex flex-wrap gap-4" // Use flex-wrap for a grid
              >
                {skills
                  .filter((skill) => skill.category === category.id)
                  .map((skill) => (
                    // This is the new "Skill Badge"
                    <motion.div
                      key={skill.name}
                      variants={itemVariants} // Use new pop-in animation
                      className="flex items-center space-x-3 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
                    >
                      <SkillIcon iconName={skill.icon} />
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};