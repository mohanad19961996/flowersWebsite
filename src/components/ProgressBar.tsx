import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useTheme } from './ThemeProvider';

export function ProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const { colorScheme } = useTheme();

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const progress = scrollHeight > 0 ? (scrolled / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress();

    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-background/20 backdrop-blur-sm">
      <motion.div
        className="h-full bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] origin-left"
        style={{
          scaleX: scrollProgress / 100,
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrollProgress / 100 }}
        transition={{ duration: 0.1, ease: "easeOut" }}
      />
      
      {/* Subtle glow effect */}
      <div 
        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] opacity-50 blur-sm origin-left"
        style={{
          width: `${scrollProgress}%`,
        }}
      />
    </div>
  );
}