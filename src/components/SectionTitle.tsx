import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { useTheme } from './ThemeProvider';
import { Sparkles, Zap, Star, Crown } from 'lucide-react';

interface SectionTitleProps {
  title: string;
  titleEn: string;
  subtitle?: string;
  subtitleEn?: string;
  variant?: 'default' | 'hero' | 'elegant' | 'premium';
  className?: string;
  showDecorator?: boolean;
  alignment?: 'left' | 'center' | 'right';
}

export function SectionTitle({ 
  title, 
  titleEn, 
  subtitle,
  subtitleEn,
  variant = 'default',
  className = '',
  showDecorator = true,
  alignment = 'center'
}: SectionTitleProps) {
  const { language } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const titleRef = useRef<HTMLDivElement>(null);
  const isArabic = language === 'ar';

  // Animation values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-100, 100], [5, -5]);
  const rotateY = useTransform(mouseX, [-100, 100], [-5, 5]);
  
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  // Variant styles
  const getVariantStyles = () => {
    switch (variant) {
      case 'hero':
        return {
          titleSize: 'text-4xl lg:text-6xl xl:text-7xl',
          subtitleSize: 'text-lg lg:text-xl',
          titleWeight: 'font-black',
          spacing: 'mb-16 lg:mb-20'
        };
      case 'elegant':
        return {
          titleSize: 'text-2xl lg:text-4xl xl:text-5xl',
          subtitleSize: 'text-base lg:text-lg',
          titleWeight: 'font-bold',
          spacing: 'mb-12 lg:mb-16'
        };
      case 'premium':
        return {
          titleSize: 'text-3xl lg:text-5xl xl:text-6xl',
          subtitleSize: 'text-lg lg:text-xl',
          titleWeight: 'font-extrabold',
          spacing: 'mb-14 lg:mb-18'
        };
      default:
        return {
          titleSize: 'text-3xl lg:text-4xl',
          subtitleSize: 'text-base lg:text-lg',
          titleWeight: 'font-bold',
          spacing: 'mb-12 lg:mb-16'
        };
    }
  };

  const styles = getVariantStyles();
  
  const alignmentClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }[alignment];

  // Handle mouse movement
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!titleRef.current) return;
    
    const rect = titleRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;
    
    setMousePosition({ x, y });
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Decorator icons
  const getDecoratorIcon = () => {
    switch (variant) {
      case 'hero': return Crown;
      case 'elegant': return Star;
      case 'premium': return Zap;
      default: return Sparkles;
    }
  };

  const DecoratorIcon = getDecoratorIcon();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, type: "spring", stiffness: 400, damping: 25 }}
      className={`${styles.spacing} ${alignmentClass} ${className}`}
    >
      {/* Main Title Container */}
      <div 
        ref={titleRef}
        className="relative inline-block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Animated Background Glow */}
        <motion.div
          className="absolute inset-0 -z-10 rounded-2xl blur-xl"
          animate={{
            opacity: isHovered ? 0.3 : 0,
            scale: isHovered ? 1.1 : 0.95,
          }}
          transition={{ duration: 0.4 }}
        >
          <div 
            className="w-full h-full bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] rounded-2xl"
            style={{ opacity: 0.3 }}
          />
        </motion.div>

        {/* 3D Title */}
        <motion.h2
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
          }}
          className={`${styles.titleSize} ${styles.titleWeight} relative inline-block transition-all duration-300 cursor-pointer`}
        >
          {/* Background Text Shadow */}
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-[var(--theme-primary)]/20 to-[var(--theme-secondary)]/20 bg-clip-text text-transparent blur-sm"
            animate={{
              scale: isHovered ? 1.02 : 1,
              opacity: isHovered ? 0.8 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {isArabic ? title : titleEn}
          </motion.span>

          {/* Main Text */}
          <motion.span
            className="relative z-10 bg-gradient-to-r from-[var(--theme-primary)] via-[var(--theme-secondary)] to-[var(--theme-primary)] bg-clip-text text-transparent"
            style={{
              backgroundSize: '200% 100%',
            }}
            animate={{
              backgroundPositionX: isHovered ? '100%' : '0%',
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {isArabic ? title : titleEn}
          </motion.span>

          {/* Hover Border Effect */}
          <motion.div
            className="absolute inset-0 rounded-lg border-2"
            animate={{
              borderColor: isHovered ? 'var(--theme-primary)' : 'transparent',
              boxShadow: isHovered 
                ? '0 0 30px rgba(var(--theme-primary), 0.3)' 
                : '0 0 0px transparent',
            }}
            transition={{ duration: 0.4 }}
          />

          {/* Animated Underline */}
          <motion.div
            className="absolute -bottom-2 left-0 bg-gradient-to-r from-[var(--theme-primary)] via-[var(--theme-secondary)] to-[var(--theme-accent)] rounded-full"
            initial={{ width: 0, height: 4 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            animate={{
              height: isHovered ? 6 : 4,
            }}
            transition={{ 
              width: { duration: 1, delay: 0.5 },
              height: { duration: 0.3 }
            }}
          />

          {/* Floating Particles */}
          <AnimatePresence>
            {isHovered && showDecorator && (
              <>
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ 
                      opacity: 0, 
                      scale: 0,
                      x: 0,
                      y: 0
                    }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      x: (Math.random() - 0.5) * 100,
                      y: (Math.random() - 0.5) * 100,
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{
                      duration: 2,
                      delay: i * 0.1,
                      ease: "easeOut"
                    }}
                    className="absolute pointer-events-none z-20"
                  >
                    <DecoratorIcon className="w-4 h-4 text-[var(--theme-secondary)]" />
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>
        </motion.h2>

        {/* Side Decorators */}
        {showDecorator && (
          <>
            {/* Left Decorator */}
            <motion.div
              className={`absolute top-1/2 transform -translate-y-1/2 ${
                isArabic ? 'right-full mr-6' : 'left-full ml-6'
              }`}
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
              animate={{
                rotate: isHovered ? 360 : 0,
                scale: isHovered ? 1.2 : 1,
              }}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] flex items-center justify-center shadow-lg">
                <DecoratorIcon className="w-6 h-6 text-white" />
              </div>
            </motion.div>

            {/* Right Decorator */}
            <motion.div
              className={`absolute top-1/2 transform -translate-y-1/2 ${
                isArabic ? 'left-full ml-6' : 'right-full mr-6'
              }`}
              initial={{ opacity: 0, scale: 0, rotate: 180 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
              animate={{
                rotate: isHovered ? -360 : 0,
                scale: isHovered ? 1.2 : 1,
              }}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[var(--theme-secondary)] to-[var(--theme-accent)] flex items-center justify-center shadow-lg">
                <DecoratorIcon className="w-6 h-6 text-white" />
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Subtitle */}
      {(subtitle || subtitleEn) && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className={`${styles.subtitleSize} text-muted-foreground mt-4 max-w-4xl ${
            alignment === 'center' ? 'mx-auto' : ''
          }`}
        >
          {isArabic ? subtitle : subtitleEn}
        </motion.p>
      )}

      {/* Animated Divider */}
      <motion.div
        className={`flex items-center mt-8 ${alignmentClass}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-[var(--theme-primary)] to-transparent"
          initial={{ width: 0 }}
          whileInView={{ width: alignment === 'center' ? '120px' : '80px' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        />
        
        {alignment === 'center' && (
          <>
            <motion.div
              className="w-3 h-3 mx-4 rounded-full bg-[var(--theme-primary)]"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.2, type: "spring" }}
              whileHover={{ scale: 1.5 }}
            />
            
            <motion.div
              className="h-px bg-gradient-to-r from-transparent via-[var(--theme-secondary)] to-transparent"
              initial={{ width: 0 }}
              whileInView={{ width: '120px' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 1 }}
            />
          </>
        )}
      </motion.div>
    </motion.div>
  );
}