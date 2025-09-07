import React from 'react';
import { motion } from 'motion/react';

interface SectionDividerProps {
  variant?: 'default' | 'gradient' | 'dotted' | 'elegant';
  className?: string;
}

export function SectionDivider({ variant = 'default', className = '' }: SectionDividerProps) {
  const variants = {
    default: (
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`h-[1px] bg-gradient-to-r from-transparent via-[var(--theme-primary)] to-transparent mx-auto origin-center ${className}`}
        style={{ width: '60%' }}
      />
    ),
    
    gradient: (
      <motion.div 
        className="flex items-center justify-center py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className={`h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-primary)] via-[var(--theme-secondary)] to-transparent origin-center ${className}`}
          style={{ width: '50%' }}
        />
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="w-3 h-3 rounded-full bg-[var(--theme-primary)] mx-4 shadow-lg"
          style={{ 
            boxShadow: `0 0 20px var(--theme-primary)`,
          }}
        />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className={`h-[2px] bg-gradient-to-r from-[var(--theme-secondary)] via-[var(--theme-primary)] to-transparent origin-center ${className}`}
          style={{ width: '50%' }}
        />
      </motion.div>
    ),
    
    dotted: (
      <motion.div 
        className="flex items-center justify-center gap-2 py-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
      >
        {[0, 1, 2, 3, 4].map((index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.4, 
              delay: index * 0.1 + 0.3,
              ease: "easeOut"
            }}
            className={`w-2 h-2 rounded-full ${className}`}
            style={{
              background: index === 2 
                ? `var(--theme-primary)` 
                : `var(--theme-primary)`,
              opacity: index === 2 ? 1 : 0.4,
              boxShadow: index === 2 ? `0 0 10px var(--theme-primary)` : 'none'
            }}
          />
        ))}
      </motion.div>
    ),
    
    elegant: (
      <motion.div 
        className="flex items-center justify-center py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-[1px] bg-gradient-to-r from-transparent via-[var(--theme-primary)]/30 to-[var(--theme-primary)] origin-left ${className}`}
          style={{ width: '20%' }}
        />
        
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-6 relative"
        >
          <div 
            className="w-8 h-8 rounded-full border-2 flex items-center justify-center"
            style={{ 
              borderColor: `var(--theme-primary)`,
              background: `linear-gradient(45deg, var(--theme-primary)/10, var(--theme-secondary)/10)`
            }}
          >
            <div 
              className="w-3 h-3 rounded-full"
              style={{ background: `var(--theme-primary)` }}
            />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-[1px] bg-gradient-to-r from-[var(--theme-primary)] via-[var(--theme-primary)]/30 to-transparent origin-right ${className}`}
          style={{ width: '20%' }}
        />
      </motion.div>
    )
  };

  return (
    <div className="flex items-center justify-center py-4">
      {variants[variant]}
    </div>
  );
}