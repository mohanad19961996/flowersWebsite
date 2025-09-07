import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme, colorSchemes } from './ThemeProvider';
import { Button } from './ui/button';
import { ArrowLeft, ArrowRight, Heart, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { TypewriterText } from './TypewriterText';

const translations = {
  ar: {
    title: 'اكتشف عالماً من الجمال والعبير',
    subtitle: 'حيث تتحدث الورود بلغة القلوب وتحكي أجمل القصص',
    description: 'نحن نؤمن بأن كل وردة تحمل رسالة خاصة، وكل باقة تحكي قصة حب فريدة. اختر من مجموعتنا المتنوعة من أجود أنواع الورود المختارة بعناية فائقة لتعبر عن مشاعرك بأصدق طريقة ممكنة.',
    cta1: 'استكشف المجموعة',
    cta2: 'تواصل معنا',
    stats: {
      customers: 'عميل سعيد',
      flowers: 'نوع من الورود',
      cities: 'مدينة نخدمها'
    },
    psychologyNote: 'دراسات علم النفس تؤكد أن الورود تحفز إفراز هرمونات السعادة وتقلل التوتر بنسبة 68%'
  },
  en: {
    title: 'Discover a World of Beauty and Fragrance',
    subtitle: 'Where flowers speak the language of hearts and tell the most beautiful stories',
    description: 'We believe every rose carries a special message, and every bouquet tells a unique love story. Choose from our diverse collection of the finest roses, carefully selected to express your feelings in the most authentic way possible.',
    cta1: 'Explore Collection',
    cta2: 'Contact Us',
    stats: {
      customers: 'Happy Customers',
      flowers: 'Types of Roses',
      cities: 'Cities We Serve'
    },
    psychologyNote: 'Psychological studies confirm that roses stimulate the release of happiness hormones and reduce stress by 68%'
  }
};

// Hero images array for auto-changing functionality
const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1654308118278-26805bb870d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGJvdXF1ZXQlMjBlbGVnYW50fGVufDF8fHx8MTc1NzA5NTQ0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Beautiful red rose bouquet",
    arTitle: "باقة الورود الحمراء الفاخرة",
    enTitle: "Luxury Red Rose Bouquet"
  },
  {
    src: "https://images.unsplash.com/photo-1559230813-144e7fa6015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwbHV4dXJ5JTIwYm91cXVldHxlbnwxfHx8fDE3NTcwOTU0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Elegant white rose arrangement",
    arTitle: "تنسيق الورود البيضاء الأنيق",
    enTitle: "Elegant White Rose Arrangement"
  },
  {
    src: "https://images.unsplash.com/photo-1467968308316-4bc4b3e47027?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcm9zZXMlMjB3ZWRkaW5nJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NTcwOTU0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Soft pink roses collection",
    arTitle: "مجموعة الورود الوردية الناعمة",
    enTitle: "Soft Pink Roses Collection"
  },
  {
    src: "https://images.unsplash.com/photo-1632660055730-1f1941088b91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjBpdm9yeSUyMHJvc2VzJTIwd2VkZGluZyUyMGx1eHVyeXxlbnwxfHx8fDE3NTcxNzYzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Champagne ivory roses wedding",
    arTitle: "ورود شامبانيا عاجية للأعراس",
    enTitle: "Champagne Ivory Wedding Roses"
  },
  {
    src: "https://images.unsplash.com/photo-1679678109868-cb5bd66d61dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXhlZCUyMGNvbG9yZnVsJTIwZmxvd2VycyUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTc2MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Mixed colorful flowers bouquet",
    arTitle: "باقة الزهور الملونة المختلطة",
    enTitle: "Mixed Colorful Flowers Bouquet"
  },
  {
    src: "https://images.unsplash.com/photo-1615927767643-6459df050039?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBsYXZlbmRlciUyMHJvc2VzJTIwd2VkZGluZ3xlbnwxfHx8fDE3NTcxNzYzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Purple lavender roses wedding",
    arTitle: "ورود بنفسجية لافندر للأعراس",
    enTitle: "Purple Lavender Wedding Roses"
  }
];

export function Hero() {
  const { language, colorScheme } = useTheme();
  const t = translations[language];
  const isArabic = language === 'ar';
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;
  
  // State for auto-changing images
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Auto-change image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 4000); // Change every 4 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Navigation functions
  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? heroImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % heroImages.length
    );
  };

  const stats = [
    { number: '10,000+', label: t.stats.customers },
    { number: '150+', label: t.stats.flowers },
    { number: '25+', label: t.stats.cities }
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background/95 to-muted/50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated background shapes */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-10 right-10 w-20 h-20 rounded-full opacity-10"
          style={{ backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
        />
        
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 0.8, 1],
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-20 left-10 w-32 h-32 rounded-full opacity-5"
          style={{ backgroundColor: `var(--theme-secondary, ${colorSchemes[colorScheme].secondary})` }}
        />

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-20, -100, -20],
              x: [-10, 10, -10],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 2,
              ease: "easeInOut"
            }}
            className={`absolute w-2 h-2 rounded-full opacity-20`}
            style={{ 
              backgroundColor: `var(--theme-accent, ${colorSchemes[colorScheme].accent})`,
              left: `${20 + i * 15}%`,
              top: `${60 + (i % 3) * 10}%`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isArabic ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left rtl:lg:text-right"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] px-4 py-2 rounded-full mb-6 border border-[var(--theme-primary)]/20"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">{t.psychologyNote}</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-4xl lg:text-5xl text-center font-bold mb-6 leading-tight bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent"
            >
              {t.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center text-xl lg:text-2xl text-[var(--theme-primary)] mb-6 font-medium"
            >
              {t.subtitle}
            </motion.h2>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mb-8"
            >
              <TypewriterText
                text={t.description}
                delay={1500}
                speed={30}
                className="text-foreground text-lg leading-relaxed max-w-2xl"
                showCursor={true}
                cursorChar="▌"
              />
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start rtl:lg:justify-end mb-12"
            >
              <Button
                size="lg"
                className="group bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
                style={{
                  backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})`,
                }}
              >
                <Heart className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2 group-hover:scale-110 transition-transform" />
                {t.cta1}
                <ArrowIcon className="w-5 h-5 ml-2 rtl:ml-0 rtl:mr-2 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="group border-[var(--theme-primary)] text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
                style={{
                  borderColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})`
                }}
              >
                {t.cta2}
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1.6 + index * 0.2 }}
                  className="text-center"
                >
                  <div 
                    className="text-2xl lg:text-3xl font-bold mb-1"
                    style={{ color: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-foreground text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: isArabic ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              {/* Main image with auto-changing functionality */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 group"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImageIndex}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      className="relative"
                    >
                      <ImageWithFallback
                        src={heroImages[currentImageIndex].src}
                        alt={heroImages[currentImageIndex].alt}
                        className="w-full h-[350px] lg:h-[420px] max-w-lg mx-auto object-cover rounded-2xl shadow-2xl border-4 border-[var(--theme-primary)]/20 hover:border-[var(--theme-primary)]/50 transition-all duration-500 hover:scale-105 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] hover:shadow-[var(--theme-primary)]/20"
                      />
                      
                      {/* Image overlay with title */}
                      <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-black/95 backdrop-blur-md rounded-lg p-3 text-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                        <p className="text-sm font-medium text-foreground">
                          {isArabic ? heroImages[currentImageIndex].arTitle : heroImages[currentImageIndex].enTitle}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={goToPrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 dark:bg-black/95 backdrop-blur-sm border-[var(--theme-primary)]/30 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{
                      borderColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})`
                    }}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={goToNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 dark:bg-black/95 backdrop-blur-sm border-[var(--theme-primary)]/30 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{
                      borderColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})`
                    }}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </Button>
                </div>
                
                {/* Image indicators */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-110 ${
                        index === currentImageIndex
                          ? 'bg-[var(--theme-primary)] scale-125 shadow-md'
                          : 'bg-border hover:bg-[var(--theme-primary)]/50'
                      }`}
                      style={{
                        backgroundColor: index === currentImageIndex 
                          ? `var(--theme-primary, ${colorSchemes[colorScheme].primary})` 
                          : undefined
                      }}
                    />
                  ))}
                </div>

                {/* Image counter */}
                <div className="absolute top-4 right-4 bg-white/95 dark:bg-black/95 backdrop-blur-md rounded-full px-3 py-1 text-sm font-medium text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {currentImageIndex + 1} / {heroImages.length}
                </div>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 rtl:-left-4 rtl:right-auto w-8 h-8 rounded-full border-2 opacity-30"
                style={{ borderColor: `var(--theme-secondary, ${colorSchemes[colorScheme].secondary})` }}
              />
              
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-6 -left-6 rtl:-right-6 rtl:left-auto w-12 h-12 rounded-full border-2 opacity-20"
                style={{ borderColor: `var(--theme-accent, ${colorSchemes[colorScheme].accent})` }}
              />

              {/* Glow effect */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-20 blur-3xl"
                style={{ backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}