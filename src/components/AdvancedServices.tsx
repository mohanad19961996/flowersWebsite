import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionTitle } from './SectionTitle';
import { 
  Crown, 
  Sparkles, 
  Zap, 
  Shield, 
  Star, 
  Award, 
  Gem, 
  Heart,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Users,
  Globe,
  Clock,
  Target,
  Lightbulb,
  Gift,
  Diamond,
  Palette
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useTheme } from './ThemeProvider';

interface ServicePlan {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  originalPrice?: number;
  duration: string;
  durationEn: string;
  description: string;
  descriptionEn: string;
  features: string[];
  featuresEn: string[];
  icon: React.ComponentType<any>;
  gradient: string;
  popular?: boolean;
  premium?: boolean;
  badge?: string;
  badgeEn?: string;
}

const servicePlans: ServicePlan[] = [
  {
    id: 'basic',
    name: 'باقة البداية',
    nameEn: 'Starter Package',
    price: 99,
    originalPrice: 149,
    duration: 'شهرياً',
    durationEn: 'Monthly',
    description: 'مثالية للمناسبات البسيطة والهدايا اليومية',
    descriptionEn: 'Perfect for simple occasions and daily gifts',
    features: [
      'توصيل مجاني داخل المدينة',
      '15 نوع من الورود المختارة',
      'تغليف أنيق احترافي',
      'بطاقة معايدة مجانية',
      'ضمان الجودة لمدة 3 أيام'
    ],
    featuresEn: [
      'Free delivery within city',
      '15 selected rose varieties',
      'Professional elegant packaging',
      'Free greeting card',
      '3-day quality guarantee'
    ],
    icon: Heart,
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    id: 'premium',
    name: 'باقة النخبة',
    nameEn: 'Premium Elite',
    price: 299,
    originalPrice: 399,
    duration: 'شهرياً',
    durationEn: 'Monthly',
    description: 'للعملاء المميزين الذين يقدرون الفخامة والجودة العالية',
    descriptionEn: 'For distinguished clients who appreciate luxury and high quality',
    features: [
      'توصيل VIP في أي وقت',
      '50+ نوع من أندر الورود',
      'تنسيق احترافي مخصص',
      'صندوق هدايا فاخر',
      'خدمة عملاء مخصصة 24/7',
      'ضمان استبدال فوري',
      'تصميم حسب الطلب'
    ],
    featuresEn: [
      'VIP delivery anytime',
      '50+ rarest rose varieties',
      'Custom professional arrangement',
      'Luxury gift box',
      'Dedicated 24/7 customer service',
      'Instant replacement guarantee',
      'Custom design service'
    ],
    icon: Crown,
    gradient: 'from-purple-500 to-indigo-500',
    popular: true,
    badge: 'الأكثر طلباً',
    badgeEn: 'Most Popular'
  },
  {
    id: 'royal',
    name: 'المجموعة الملكية',
    nameEn: 'Royal Collection',
    price: 599,
    originalPrice: 799,
    duration: 'شهرياً',
    durationEn: 'Monthly',
    description: 'تجربة استثنائية للملوك والشخصيات المهمة',
    descriptionEn: 'Exceptional experience for royalty and VIP personalities',
    features: [
      'ورود مستوردة من أوروبا',
      'مصمم شخصي مخصص',
      'توصيل بسيارة فاخرة',
      'مزهريات كريستال أصلية',
      'خدمة كونسيرج شخصية',
      'تصوير احترافي للمناسبة',
      'باقات لا محدودة شهرياً',
      'ضمان مدى الحياة'
    ],
    featuresEn: [
      'European imported roses',
      'Dedicated personal designer',
      'Luxury car delivery',
      'Authentic crystal vases',
      'Personal concierge service',
      'Professional event photography',
      'Unlimited monthly bouquets',
      'Lifetime guarantee'
    ],
    icon: Diamond,
    gradient: 'from-amber-500 to-orange-500',
    premium: true,
    badge: 'حصري',
    badgeEn: 'Exclusive'
  }
];

const stats = [
  { 
    number: '50K+', 
    label: 'عميل سعيد', 
    labelEn: 'Happy Clients',
    icon: Users,
    color: 'text-blue-500'
  },
  { 
    number: '99.9%', 
    label: 'نسبة الرضا', 
    labelEn: 'Satisfaction Rate',
    icon: Star,
    color: 'text-yellow-500'
  },
  { 
    number: '150+', 
    label: 'نوع وردة', 
    labelEn: 'Rose Varieties',
    icon: Palette,
    color: 'text-pink-500'
  },
  { 
    number: '24/7', 
    label: 'دعم متواصل', 
    labelEn: 'Support',
    icon: Clock,
    color: 'text-green-500'
  }
];

interface AdvancedServicesProps {
  className?: string;
}

export function AdvancedServices({ className = '' }: AdvancedServicesProps) {
  const { language } = useTheme();
  const isArabic = language === 'ar';
  const [selectedPlan, setSelectedPlan] = useState<string>('premium');
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [animatedNumbers, setAnimatedNumbers] = useState<{[key: string]: number}>({});
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateNumbers();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateNumbers = () => {
    stats.forEach((stat, index) => {
      let startValue = 0;
      let endValue = 0;
      
      if (stat.number.includes('K')) {
        endValue = parseInt(stat.number.replace('K+', ''));
      } else if (stat.number.includes('%')) {
        endValue = parseFloat(stat.number.replace('%', ''));
      } else if (stat.number.includes('+')) {
        endValue = parseInt(stat.number.replace('+', ''));
      } else {
        return; // Skip 24/7
      }

      const duration = 2000; // 2 seconds
      const increment = endValue / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        startValue += increment;
        if (startValue >= endValue) {
          startValue = endValue;
          clearInterval(timer);
        }
        
        setAnimatedNumbers(prev => ({
          ...prev,
          [index]: Math.floor(startValue)
        }));
      }, 16);
    });
  };

  const getDisplayNumber = (stat: any, index: number) => {
    if (stat.number === '24/7') return '24/7';
    
    const animatedValue = animatedNumbers[index] || 0;
    
    if (stat.number.includes('K')) {
      return animatedValue + 'K+';
    } else if (stat.number.includes('%')) {
      return animatedValue + '%';
    } else if (stat.number.includes('+')) {
      return animatedValue + '+';
    }
    
    return stat.number;
  };

  return (
    <div ref={sectionRef} className={`relative overflow-hidden ${className}`}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--theme-primary)]/5 via-transparent to-[var(--theme-secondary)]/5" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30" />

      {/* Floating Decoration Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-[var(--theme-primary)]/20 to-[var(--theme-secondary)]/20 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-tl from-[var(--theme-secondary)]/15 to-[var(--theme-primary)]/15 rounded-full blur-2xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Section Header */}
        <SectionTitle
          title="خدماتنا المتقدمة"
          titleEn="Advanced Services"
          subtitle="اكتشف باقاتنا المصممة خصيصاً لتلبية احتياجاتك المختلفة مع أعلى مستويات الخدمة والجودة"
          subtitleEn="Discover our specially designed packages to meet your different needs with the highest levels of service and quality"
          variant="premium"
          alignment="center"
          className="mb-16"
        />

        {/* Advanced Statistics Dashboard */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                onHoverStart={() => setHoveredStat(index)}
                onHoverEnd={() => setHoveredStat(null)}
                className="group relative"
              >
                {/* Glassmorphism Card */}
                <div className="relative overflow-hidden">
                  {/* Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${
                    hoveredStat === index 
                      ? 'from-[var(--theme-primary)]/20 to-[var(--theme-secondary)]/20' 
                      : 'from-[var(--theme-primary)]/5 to-[var(--theme-secondary)]/5'
                  } transition-all duration-500 blur-sm`} />
                  
                  {/* Glass Card */}
                  <div className={`relative bg-background/40 backdrop-blur-lg border border-white/20 dark:border-white/10 rounded-2xl p-6 transition-all duration-500 ${
                    hoveredStat === index 
                      ? 'transform scale-105 shadow-2xl shadow-[var(--theme-primary)]/20' 
                      : 'shadow-lg'
                  }`}>
                    
                    {/* Floating Icon */}
                    <div className="relative mb-4 flex justify-center">
                      <div className={`relative group-hover:scale-110 transition-transform duration-300`}>
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--theme-primary)] to-[var(--theme-secondary)] rounded-full blur-md opacity-30 animate-pulse" />
                        <div className={`relative w-16 h-16 ${stat.color} bg-current/10 rounded-full flex items-center justify-center border border-current/20`}>
                          <IconComponent className="w-8 h-8" />
                        </div>
                      </div>
                    </div>

                    {/* Animated Number */}
                    <div className="text-center">
                      <div className={`text-3xl lg:text-4xl font-bold mb-2 bg-gradient-to-br from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent transition-all duration-300 ${
                        hoveredStat === index ? 'scale-110' : ''
                      }`}>
                        {isVisible ? getDisplayNumber(stat, index) : '0'}
                      </div>
                      <div className="text-sm text-muted-foreground font-medium">
                        {isArabic ? stat.label : stat.labelEn}
                      </div>
                    </div>

                    {/* Hover Effect Lines */}
                    <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] transition-all duration-500 ${
                      hoveredStat === index ? 'w-full' : 'w-0'
                    }`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Advanced Morphing Service Plans */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {servicePlans.map((plan, index) => {
            const IconComponent = plan.icon;
            const isSelected = selectedPlan === plan.id;
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="group relative"
                onClick={() => setSelectedPlan(plan.id)}
              >
                {/* Morphing Container */}
                <div className={`relative overflow-hidden transition-all duration-700 transform cursor-pointer ${
                  isSelected || plan.popular 
                    ? 'scale-105 lg:scale-110' 
                    : 'hover:scale-105'
                }`}>
                  
                  {/* Background Morphing Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-10 transition-all duration-700 ${
                    isSelected ? 'opacity-20 blur-sm' : 'group-hover:opacity-15'
                  }`} />
                  
                  {/* Premium Glow Effect */}
                  {plan.premium && (
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-500/20 animate-pulse" />
                  )}

                  {/* Glass Morphism Card */}
                  <Card className={`relative bg-background/60 dark:bg-background/40 backdrop-blur-xl border-2 transition-all duration-500 h-full ${
                    isSelected 
                      ? 'border-[var(--theme-primary)] shadow-2xl shadow-[var(--theme-primary)]/25' 
                      : plan.popular 
                        ? 'border-[var(--theme-secondary)] shadow-xl shadow-[var(--theme-secondary)]/20'
                        : 'border-border/50 hover:border-[var(--theme-primary)]/50 shadow-lg hover:shadow-xl'
                  }`}>
                    
                    {/* Popular/Premium Badge */}
                    {(plan.popular || plan.premium) && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                          className={`px-6 py-2 rounded-full text-white text-sm font-medium shadow-lg ${
                            plan.premium 
                              ? 'bg-gradient-to-r from-amber-500 to-orange-500' 
                              : 'bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {plan.premium ? <Diamond className="w-4 h-4" /> : <Star className="w-4 h-4" />}
                            {isArabic ? plan.badge : plan.badgeEn}
                          </div>
                        </motion.div>
                      </div>
                    )}

                    <div className="p-8">
                      {/* Icon with 3D Effect */}
                      <div className="relative mb-6 flex justify-center">
                        <div className="relative group-hover:scale-110 transition-transform duration-300">
                          {/* 3D Shadow */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} rounded-2xl blur-lg opacity-30 transform translate-x-2 translate-y-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1`} />
                          
                          {/* Icon Container */}
                          <div className={`relative w-20 h-20 bg-gradient-to-br ${plan.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg transform transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1`}>
                            <IconComponent className="w-10 h-10" />
                          </div>
                        </div>
                      </div>

                      {/* Plan Details */}
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-bold mb-2">
                          {isArabic ? plan.name : plan.nameEn}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4">
                          {isArabic ? plan.description : plan.descriptionEn}
                        </p>
                        
                        {/* Pricing with Animation */}
                        <div className="flex items-center justify-center gap-2 mb-4">
                          {plan.originalPrice && (
                            <span className="text-lg text-muted-foreground line-through">
                              ${plan.originalPrice}
                            </span>
                          )}
                          <div className="text-3xl font-bold text-[var(--theme-primary)]">
                            ${plan.price}
                          </div>
                          <span className="text-muted-foreground">
                            / {isArabic ? plan.duration : plan.durationEn}
                          </span>
                        </div>
                      </div>

                      {/* Features List with Staggered Animation */}
                      <div className="space-y-3 mb-8">
                        {(isArabic ? plan.features : plan.featuresEn).map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isVisible ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.3, delay: 0.8 + index * 0.1 + featureIndex * 0.05 }}
                            className="flex items-start gap-3 group-hover:scale-105 transition-transform duration-200"
                          >
                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center mt-0.5">
                              <CheckCircle className="w-3 h-3 text-green-500" />
                            </div>
                            <span className="text-sm text-muted-foreground leading-relaxed">
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      {/* CTA Button with Advanced Hover */}
                      <Button 
                        className={`w-full relative overflow-hidden group/btn transition-all duration-300 ${
                          isSelected || plan.popular
                            ? 'bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] text-white shadow-lg'
                            : 'bg-background border-2 border-[var(--theme-primary)]/50 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white'
                        }`}
                        size="lg"
                      >
                        {/* Button Background Animation */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-secondary)] to-[var(--theme-primary)] opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                        
                        <span className="relative flex items-center justify-center gap-2">
                          {isArabic ? 'اختر هذه الباقة' : 'Choose This Plan'}
                          <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
                        </span>
                      </Button>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${plan.gradient} transition-all duration-500 ${
                      isSelected ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </Card>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action with Advanced Effects */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <div className="relative inline-block">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-primary)]/20 to-[var(--theme-secondary)]/20 rounded-2xl blur-xl" />
            
            {/* Glass Container */}
            <div className="relative bg-background/60 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-8 shadow-2xl">
              <h4 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent">
                {isArabic ? 'هل تحتاج استشارة مجانية؟' : 'Need a Free Consultation?'}
              </h4>
              <p className="text-muted-foreground mb-6 max-w-lg">
                {isArabic 
                  ? 'تحدث مع خبرائنا لاختيار الباقة المناسبة لاحتياجاتك وميزانيتك'
                  : 'Talk to our experts to choose the right package for your needs and budget'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] text-white hover:shadow-lg hover:shadow-[var(--theme-primary)]/25 transition-all duration-300"
                >
                  <Lightbulb className="w-5 h-5 mr-2" />
                  {isArabic ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-[var(--theme-primary)]/50 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white transition-all duration-300"
                >
                  <Gift className="w-5 h-5 mr-2" />
                  {isArabic ? 'طلب عرض سعر' : 'Request Quote'}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}