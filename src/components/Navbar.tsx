import React, { useState, useEffect, useRef } from 'react';
import { useTheme, colorSchemes } from './ThemeProvider';
import { Button } from './ui/button';
import { 
  Moon, 
  Sun, 
  Globe, 
  Palette, 
  Heart, 
  Menu, 
  X, 
  ChevronDown,
  Sparkles,
  Zap,
  Settings,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const translations = {
  ar: {
    home: 'الرئيسية',
    featured: 'المميزة', 
    story: 'قصتنا',
    why: 'لماذا نحن',

    testimonials: 'معرض الورود',
    bouquets: 'الباقات',
    contact: 'التواصل',
    language: 'English',
    brandName: 'زهرة الحب',
    themeSettings: 'إعدادات المظهر',
    colorSchemes: 'الألوان',
    appearance: 'المظهر',
    lightMode: 'الوضع المضيء',
    darkMode: 'الوضع المظلم'
  },
  en: {
    home: 'Home',
    featured: 'Featured',
    story: 'Our Story', 
    why: 'Why Us',

    testimonials: 'Gallery',
    bouquets: 'Bouquets',
    contact: 'Contact',
    language: 'العربية',
    brandName: 'Love Flower',
    themeSettings: 'Theme Settings',
    colorSchemes: 'Color Schemes',
    appearance: 'Appearance',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode'
  }
};

const schemeNames = {
  rose: { ar: 'الوردي الكلاسيكي', en: 'Classic Rose' },
  blue: { ar: 'الأزرق المحيطي', en: 'Ocean Blue' },
  green: { ar: 'الأخضر الطبيعي', en: 'Nature Green' },
  purple: { ar: 'البنفسجي الملكي', en: 'Royal Purple' },
  orange: { ar: 'البرتقالي النابض', en: 'Vibrant Orange' },
  teal: { ar: 'التركوازي الهادئ', en: 'Calm Teal' }
};

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Navbar({ activeSection, onSectionChange }: NavbarProps) {
  const { theme, language, colorScheme, setTheme, setLanguage, setColorScheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showThemePanel, setShowThemePanel] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const themePanelRef = useRef<HTMLDivElement>(null);
  const t = translations[language];
  const isArabic = language === 'ar';

  const navItems = [
    { id: 'home', label: t.home },
    { id: 'featured', label: t.featured },
    { id: 'story', label: t.story },
    { id: 'why', label: t.why },
    { id: 'testimonials', label: t.testimonials },
    { id: 'bouquets', label: t.bouquets },
    { id: 'contact', label: t.contact }
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section
      const sections = navItems.map(item => document.getElementById(item.id)).filter(Boolean);
      const navbarHeight = 80;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= navbarHeight + 50) {
            onSectionChange(navItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onSectionChange]);

  // Close theme panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themePanelRef.current && !themePanelRef.current.contains(event.target as Node)) {
        setShowThemePanel(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    onSectionChange(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-1 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-lg' 
            : 'bg-background/80 backdrop-blur-md border-b border-border/30'
        }`}
      >
        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/95 to-background/90 backdrop-blur-xl" />
        
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--theme-primary)] to-transparent opacity-60" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Section */}
            <motion.div 
              className="flex items-center gap-3 cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('home')}
            >
              <div className="relative">
                {/* Animated background glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] rounded-xl blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                
                {/* Logo container */}
                <div className="relative w-10 h-10 bg-gradient-to-br from-[var(--theme-primary)] to-[var(--theme-secondary)] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1, 1.1, 1],
                      rotate: [0, 5, -5, 3, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      times: [0, 0.2, 0.5, 0.8, 1]
                    }}
                  >
                    <Heart className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
                  </motion.div>
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1, 1.2, 1],
                      rotate: [0, -10, 10, -5, 0],
                      opacity: [0.6, 1, 0.8, 1, 0.6]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                  >
                    <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-[var(--theme-accent)]" />
                  </motion.div>
                </div>
              </div>
              
              <div className="flex flex-col">
                <motion.span 
                  className="text-xl font-bold bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{
                    backgroundSize: '200% 100%',
                    background: `linear-gradient(90deg, var(--theme-primary), var(--theme-secondary), var(--theme-accent), var(--theme-primary))`,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  {t.brandName}
                </motion.span>
                <motion.span 
                  className="text-xs text-muted-foreground -mt-1"
                  animate={{
                    opacity: [0.7, 1, 0.7],
                    y: [0, -1, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                >
                  {isArabic ? 'منذ 2008' : 'Since 2008'}
                </motion.span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 rounded-xl transition-all duration-300 group cursor-pointer ${
                    activeSection === item.id 
                      ? 'text-white shadow-lg' 
                      : 'text-foreground hover:text-[var(--theme-primary)] hover:bg-[var(--theme-primary)]/5'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 400 }}
                >
                  {/* Active background */}
                  {activeSection === item.id && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] rounded-xl"
                      layoutId="activeBackground"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-primary)]/10 to-[var(--theme-secondary)]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Text */}
                  <span className="relative z-10 font-medium text-sm">
                    {item.label}
                  </span>
                  
                  {/* Active indicator */}
                  {activeSection === item.id && (
                    <motion.div
                      className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Controls Section */}
            <div className="flex items-center gap-2">
              
              {/* Advanced Theme Panel Button */}
              <div className="relative" ref={themePanelRef}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowThemePanel(!showThemePanel)}
                  className={`w-10 h-10 rounded-xl border transition-all duration-300 cursor-pointer group ${
                    showThemePanel 
                      ? 'bg-[var(--theme-primary)]/10 border-[var(--theme-primary)]/30 text-[var(--theme-primary)]' 
                      : 'border-border/30 hover:border-[var(--theme-primary)]/50 hover:bg-[var(--theme-primary)]/5'
                  }`}
                >
                  <div className="relative">
                    <Settings className={`w-4 h-4 transition-transform duration-300 ${showThemePanel ? 'rotate-180' : 'group-hover:rotate-90'}`} />
                    <Zap className="absolute -top-1 -right-1 w-2 h-2 text-[var(--theme-secondary)] animate-pulse" />
                  </div>
                </Button>

                {/* Advanced Theme Panel */}
                <AnimatePresence>
                  {showThemePanel && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={`absolute top-12 ${isArabic ? 'left-0' : 'right-0'} w-64 sm:w-72 lg:w-80 max-w-[85vw] max-h-[85vh] bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl overflow-hidden overflow-y-auto`}
                    >
                      {/* Panel Header */}
                      <div className="p-3 sm:p-4 lg:p-6 landscape-compact-header border-b border-border/30 bg-gradient-to-r from-[var(--theme-primary)]/5 to-[var(--theme-secondary)]/5">
                        <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                          <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 bg-gradient-to-br from-[var(--theme-primary)] to-[var(--theme-secondary)] rounded-lg flex items-center justify-center">
                            <Palette className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-white" />
                          </div>
                          <h3 className="font-semibold text-sm sm:text-base lg:text-lg landscape-compact-text">{t.themeSettings}</h3>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block landscape-hide-description">
                          {isArabic ? 'اختر المظهر والألوان المفضلة لديك' : 'Choose your preferred theme and colors'}
                        </p>
                      </div>

                      {/* Appearance Mode */}
                      <div className="p-3 sm:p-4 lg:p-6 landscape-compact-content border-b border-border/30">
                        <h4 className="font-medium mb-2 sm:mb-3 lg:mb-4 text-sm sm:text-base landscape-compact-text text-foreground">{t.appearance}</h4>
                        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 lg:gap-3 landscape-compact-spacing">
                          {/* Light Mode */}
                          <motion.button
                            onClick={() => setTheme('light')}
                            className={`p-1.5 sm:p-2 lg:p-3 rounded-xl border-2 transition-all duration-300 cursor-pointer group ${
                              theme === 'light' 
                                ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5' 
                                : 'border-border/30 hover:border-[var(--theme-primary)]/30'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="flex items-center gap-1 sm:gap-2">
                              <div className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                                theme === 'light' ? 'bg-yellow-100 text-yellow-600' : 'bg-muted text-muted-foreground'
                              }`}>
                                <Sun className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                              </div>
                              <div className="text-left">
                                <div className="font-medium text-xs">{t.lightMode}</div>
                                {theme === 'light' && <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 text-[var(--theme-primary)] mt-0.5" />}
                              </div>
                            </div>
                          </motion.button>

                          {/* Dark Mode */}
                          <motion.button
                            onClick={() => setTheme('dark')}
                            className={`p-1.5 sm:p-2 lg:p-3 rounded-xl border-2 transition-all duration-300 cursor-pointer group ${
                              theme === 'dark' 
                                ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5' 
                                : 'border-border/30 hover:border-[var(--theme-primary)]/30'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="flex items-center gap-1 sm:gap-2">
                              <div className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                                theme === 'dark' ? 'bg-blue-100 text-blue-600' : 'bg-muted text-muted-foreground'
                              }`}>
                                <Moon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                              </div>
                              <div className="text-left">
                                <div className="font-medium text-xs">{t.darkMode}</div>
                                {theme === 'dark' && <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 text-[var(--theme-primary)] mt-0.5" />}
                              </div>
                            </div>
                          </motion.button>
                        </div>
                      </div>

                      {/* Color Schemes - Compact Layout */}
                      <div className="p-3 sm:p-4 lg:p-6 landscape-compact">
                        <h4 className="font-medium mb-2 sm:mb-3 lg:mb-4 text-sm sm:text-base landscape-compact-text text-foreground">{t.colorSchemes}</h4>
                        <div className="space-y-1 sm:space-y-1.5 lg:space-y-2 landscape-compact-spacing">
                          {(Object.keys(colorSchemes) as Array<keyof typeof colorSchemes>).map((scheme, index) => (
                            <motion.button
                              key={scheme}
                              onClick={() => setColorScheme(scheme)}
                              className={`w-full p-1.5 sm:p-2 lg:p-2.5 rounded-lg border transition-all duration-300 cursor-pointer group ${
                                colorScheme === scheme 
                                  ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)]/5' 
                                  : 'border-border/30 hover:border-border/50'
                              }`}
                              whileHover={{ scale: 1.01 }}
                              whileTap={{ scale: 0.99 }}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3">
                                  {/* Color Dots */}
                                  <div className="flex gap-0.5 sm:gap-1">
                                    <div 
                                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 rounded-full border border-white/20 shadow-sm"
                                      style={{ backgroundColor: colorSchemes[scheme].primary }}
                                    />
                                    <div 
                                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 rounded-full border border-white/20 shadow-sm"
                                      style={{ backgroundColor: colorSchemes[scheme].secondary }}
                                    />
                                    <div 
                                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 rounded-full border border-white/20 shadow-sm"
                                      style={{ backgroundColor: colorSchemes[scheme].accent }}
                                    />
                                  </div>
                                  
                                  {/* Scheme Name */}
                                  <span className="font-medium text-xs sm:text-sm">
                                    {isArabic ? schemeNames[scheme].ar : schemeNames[scheme].en}
                                  </span>
                                </div>
                                
                                {/* Active Indicator */}
                                {colorScheme === scheme && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 bg-[var(--theme-primary)] rounded-full flex items-center justify-center"
                                  >
                                    <Check className="w-1.5 h-1.5 sm:w-2 sm:h-2 lg:w-2.5 lg:h-2.5 text-white" />
                                  </motion.div>
                                )}
                              </div>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Language Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="w-10 h-10 rounded-xl border border-border/30 hover:border-[var(--theme-primary)]/50 hover:bg-[var(--theme-primary)]/5 cursor-pointer group"
              >
                <Globe className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-10 h-10 lg:hidden rounded-xl border border-border/30 hover:border-[var(--theme-primary)]/50 hover:bg-[var(--theme-primary)]/5 cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  {isMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-4 h-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
      </motion.nav>

      {/* Professional Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: isArabic ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isArabic ? '100%' : '-100%' }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`absolute top-17 ${isArabic ? 'right-0' : 'left-0'} w-80 max-w-[85vw] h-[calc(100vh-68px)] bg-background/95 backdrop-blur-xl border-r border-border/50 shadow-2xl overflow-y-auto`}
            >
              <div className="p-6">
                {/* Mobile Menu Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
                  <div className="w-8 h-8 bg-gradient-to-br from-[var(--theme-primary)] to-[var(--theme-secondary)] rounded-lg flex items-center justify-center">
                    <Heart className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{isArabic ? 'القائمة' : 'Menu'}</h3>
                    <p className="text-xs text-muted-foreground">{t.brandName}</p>
                  </div>
                </div>

                {/* Navigation Items */}
                <div className="space-y-2 mb-6">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                        activeSection === item.id 
                          ? 'bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] text-white shadow-lg' 
                          : 'hover:bg-[var(--theme-primary)]/5 text-foreground'
                      }`}
                      initial={{ opacity: 0, x: isArabic ? 50 : -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{item.label}</span>
                        {activeSection === item.id && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Mobile Theme Controls */}
                <div className="border-t border-border/30 pt-4">
                  <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wider">
                    {isArabic ? 'الإعدادات' : 'Settings'}
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                      variant="outline"
                      size="sm"
                      className="justify-start gap-2 cursor-pointer"
                    >
                      {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                      {theme === 'light' ? t.darkMode : t.lightMode}
                    </Button>
                    
                    <Button
                      onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                      variant="outline"
                      size="sm"
                      className="justify-start gap-2 cursor-pointer"
                    >
                      <Globe className="w-4 h-4" />
                      {t.language}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}