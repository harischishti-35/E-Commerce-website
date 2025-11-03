import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
}

export const NavLink: React.FC<NavLinkProps> = ({ href, label, onClick }) => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(href);
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top;
      const sectionBottom = section.getBoundingClientRect().bottom;
      const offset = 150;

      setIsActive(
        (sectionTop <= offset && sectionTop >= -offset) || 
        (sectionBottom >= offset && sectionTop <= offset)
      );
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [href]);

  return (
    <motion.a
      href={href}
      className={`nav-link relative ${isActive ? 'active' : ''}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
      {isActive && (
        <motion.span
          className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-500"
          layoutId="activeLinkIndicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.a>
  );
};