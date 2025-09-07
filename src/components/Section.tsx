import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from './ThemeProvider';
import { SectionTitle } from './SectionTitle';

interface SectionProps {
  id: string;
  title: string;
  titleEn: string;
  subtitle?: string;
  subtitleEn?: string;
  children: React.ReactNode;
  className?: string;
  background?: 'default' | 'gradient' | 'muted';
  titleVariant?: 'default' | 'hero' | 'elegant' | 'premium';
}

export function Section({ 
  id, 
  title, 
  titleEn, 
  subtitle,
  subtitleEn,
  children, 
  className = '', 
  background = 'default',
  titleVariant = 'elegant'
}: SectionProps) {
  const { language } = useTheme();
  const isArabic = language === 'ar';

  const getBackgroundClass = () => {
    switch (background) {
      case 'gradient':
        return 'bg-gradient-to-br from-background via-background/95 to-muted/30';
      case 'muted':
        return 'bg-muted/30';
      default:
        return 'bg-background';
    }
  };

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className={`py-16 lg:py-24 relative overflow-hidden ${getBackgroundClass()} ${className}`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_var(--theme-primary,_#e11d48)_1px,_transparent_0)] bg-[size:24px_24px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <SectionTitle
          title={title}
          titleEn={titleEn}
          subtitle={subtitle}
          subtitleEn={subtitleEn}
          variant={titleVariant}
          alignment="center"
        />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {children}
        </motion.div>
      </div>

      {/* Separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-[var(--theme-primary)] to-transparent"
      />
    </motion.section>
  );
}