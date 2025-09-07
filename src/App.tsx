import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeProvider } from './components/ThemeProvider';
import { ProgressBar } from './components/ProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Section } from './components/Section';
import { SectionTitle } from './components/SectionTitle';
import { SectionDivider } from './components/SectionDivider';
import { ProductCard } from './components/ProductCard';
import { BouquetCard } from './components/BouquetCard';
import { AdvancedSlider } from './components/AdvancedSlider';

import { ContactForm } from './components/ContactForm';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { 
  Heart, 
  Star, 
  Users, 
  Award, 
  Truck, 
  Shield, 
  Clock, 
  Gift,
  Leaf,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Phone,
  Calendar,
  Target,
  TrendingUp,
  Lightbulb,
  Eye,
  Zap,
  Building2,
  Globe
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { toast, Toaster } from 'sonner@2.0.3';
import { useTheme } from './components/ThemeProvider';

// Products data with psychological pricing
const productsData = {
  ar: [
    // Premium Romantic Collection
    {
      id: '1',
      name: 'باقة الحب الأبدي',
      nameEn: 'Eternal Love Bouquet',
      price: 85,
      image: 'https://images.unsplash.com/photo-1654308118278-26805bb870d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGJvdXF1ZXQlMjBlbGVnYW50fGVufDF8fHx8MTc1NzA5NTQ0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.9,
      reviews: 156,
      description: 'تعبر عن عمق المشاعر والحب الصادق مع هذه الباقة الأنيقة من الورود الحمراء الفاخرة المصممة خصيصاً للحظات المميزة',
      descriptionEn: 'Express deep feelings and true love with this elegant bouquet of luxury red roses specially designed for special moments',
      category: 'romantic',
      features: ['24 وردة حمراء مختارة بعناية', 'تغليف أنيق بالشريط الذهبي', 'بطاقة معايدة مجانية', 'عطر طبيعي يدوم طويلاً']
    },
    {
      id: '2',
      name: 'نعومة الربيع',
      nameEn: 'Spring Softness',
      price: 45,
      image: 'https://images.unsplash.com/photo-1467968308316-4bc4b3e47027?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcm9zZXMlMjB3ZWRkaW5nJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NTcwOTU0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.7,
      reviews: 89,
      description: 'ورود وردية رقيقة تبعث السكينة والهدوء في النفس، مثالية للمناسبات الرومانسية والاحتفالات الهادئة',
      descriptionEn: 'Delicate pink roses that bring peace and tranquility to the soul, perfect for romantic occasions and quiet celebrations',
      category: 'elegant',
      features: ['18 وردة وردية طازجة', 'أوراق خضراء طبيعية', 'تصميم كلاسيكي أنيق', 'مناسبة لجميع الأعمار']
    },
    {
      id: '3',
      name: 'النقاء المطلق',
      nameEn: 'Pure Perfection',
      price: 65,
      image: 'https://images.unsplash.com/photo-1559230813-144e7fa6015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwbHV4dXJ5JTIwYm91cXVldHxlbnwxfHx8fDE3NTcwOTU0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8,
      reviews: 203,
      description: 'الورود البيضاء ترمز للصفاء والبداية الجديدة، خيار مثالي للاحتفالات الخاصة والمناسبات الدينية',
      descriptionEn: 'White roses symbolize purity and new beginnings, perfect choice for special celebrations and religious occasions',
      category: 'wedding',
      features: ['20 وردة بيضاء نقية', 'تنسيق احترافي مميز', 'رمز للطهارة والنقاء', 'منا��بة للأعراس والخطوبات']
    },

    // Luxury Gift Collection
    {
      id: '4',
      name: 'صندوق الذكريات الفاخر',
      nameEn: 'Luxury Memory Box',
      price: 150,
      image: 'https://images.unsplash.com/photo-1701685809731-40194912cc2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyb21hbnRpYyUyMHJvc2VzJTIwZ2lmdCUyMGJveHxlbnwxfHx8fDE3NTcwOTU0NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5.0,
      reviews: 78,
      description: 'صندوق أنيق يحتوي على ورود مختارة بعناية مع هدايا مميزة تحفظ الذكريات الجميلة لسنوات قادمة',
      descriptionEn: 'Elegant box containing carefully selected roses with special gifts that preserve beautiful memories for years to come',
      category: 'luxury',
      features: ['صندوق جلدي فاخر قابل للإعادة الاستخدام', 'مجوهرات أو عطور مختارة', 'بطاقة شخصية مطبوعة', 'ضمان الجودة لمدة أسبوع']
    },
    {
      id: '5',
      name: 'تحفة الملوك',
      nameEn: 'Royal Masterpiece',
      price: 199,
      image: 'https://images.unsplash.com/photo-1746746411884-2ef72ed67a7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByb3NlJTIwYm94JTIwcHJlbWl1bSUyMGdpZnR8ZW58MXx8fHwxNzU3MTc2MzE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5.0,
      reviews: 45,
      description: 'مجموعة استثنائية من أرقى الورود المرتبة في صندوق مطلي بالذهب، مصممة للشخصيات المهمة والمناسبات الخاصة جداً',
      descriptionEn: 'Exceptional collection of finest roses arranged in gold-plated box, designed for VIPs and very special occasions',
      category: 'premium',
      features: ['36 وردة من أندر الأصناف', 'صندوق مطلي بالذهب 24 قيراط', 'شهادة أصالة مرفقة', 'خدمة توصيل VIP مجانية']
    },

    // Seasonal & Colorful Collection
    {
      id: '6',
      name: 'أشراق الشمس',
      nameEn: 'Sunshine Radiance',
      price: 55,
      image: 'https://images.unsplash.com/photo-1667967926637-3af96ed7c9de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjByb3NlcyUyMGJvdXF1ZXQlMjBlbGVnYW50fGVufDF8fHx8MTc1NzE3NjMwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.6,
      reviews: 142,
      description: 'ورود صفراء مشرقة كأشعة الشمس تبعث الفرح والتفاؤل، مثالية لتهنئة النجاح والإنجازات المميزة',
      descriptionEn: 'Bright yellow roses like sunshine rays that bring joy and optimism, perfect for congratulating success and achievements',
      category: 'celebration',
      features: ['15 وردة صفراء مشعة', 'تصميم يبعث الطاقة الإيجابية', 'مناسبة للتهاني والتبريكات', 'تدوم لفترة طويلة']
    },
    {
      id: '7',
      name: 'سحر الخريف',
      nameEn: 'Autumn Magic',
      price: 48,
      image: 'https://images.unsplash.com/photo-1695989636785-2c35fc7209e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjByb3NlcyUyMGF1dHVtbiUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTc2MzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.5,
      reviews: 98,
      description: 'ورود برتقالية دافئة تعكس جمال فصل الخريف وتضفي لمسة من الدفء والحنان على أي مكان',
      descriptionEn: 'Warm orange roses reflecting the beauty of autumn season, adding a touch of warmth and tenderness to any space',
      category: 'seasonal',
      features: ['16 وردة برتقالية دافئة', 'ألوان خريفية مريحة للنظر', 'تحفز الشعور بالراحة', 'مثالية للديكور المنزلي']
    },
    {
      id: '8',
      name: 'ألوان الطيف',
      nameEn: 'Rainbow Spectrum',
      price: 72,
      image: 'https://images.unsplash.com/photo-1679678109868-cb5bd66d61dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXhlZCUyMGNvbG9yZnVsJTIwZmxvd2VycyUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTc2MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8,
      reviews: 189,
      description: 'مزيج ساحر من الألوان المتنوعة يضفي البهجة والحيوية، مثالي للأطفال والمناسبات المفعمة بالحياة',
      descriptionEn: 'Enchanting mix of diverse colors that adds joy and vitality, perfect for children and lively occasions',
      category: 'mixed',
      features: ['20 وردة متعددة الألوان', 'تصميم مبهج ومفعم بالحياة', 'يحفز المشاعر الإيجابية', 'مناسب لجميع الأعمار']
    },

    // Elegant Bridal Collection
    {
      id: '9',
      name: 'حلم العروس',
      nameEn: "Bride's Dream",
      price: 110,
      image: 'https://images.unsplash.com/photo-1632660055730-1f1941088b91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjBpdm9yeSUyMHJvc2VzJTIwd2VkZGluZyUyMGx1eHVyeXxlbnwxfHx8fDE3NTcxNzYzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.9,
      reviews: 127,
      description: 'ورود شامبانيا أنيقة تمثل رقة العروس وجمالها، مصممة خصيصاً لحفلات الزفاف والخطوبة الفاخرة',
      descriptionEn: 'Elegant champagne roses representing the gentleness and beauty of the bride, specially designed for luxury weddings and engagements',
      category: 'wedding',
      features: ['25 وردة شامبانيا فاخرة', 'تنسيق احترافي للأعراس', 'ألوان متناسقة مع فساتين الزفاف', 'يمكن تنسيقها مع باقي الديكور']
    },
    {
      id: '10',
      name: 'سر الأميرات',
      nameEn: 'Princess Secret',
      price: 89,
      image: 'https://images.unsplash.com/photo-1615927767643-6459df050039?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBsYXZlbmRlciUyMHJvc2VzJTIwd2VkZGluZ3xlbnwxfHx8fDE3NTcxNzYzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.7,
      reviews: 156,
      description: 'ورود بنفسجية ساحرة تحمل سر الجمال الملكي، تضفي لمسة من الغموض والأناقة الأرستقراطية',
      descriptionEn: 'Enchanting purple roses carrying the secret of royal beauty, adding a touch of mystery and aristocratic elegance',
      category: 'elegant',
      features: ['22 وردة بنفسجية نادرة', 'لون مميز وغير تقليدي', 'عطر خفيف ومنعش', 'تمثل الفخامة والغموض']
    },
    {
      id: '11',
      name: 'نسيم المرجان',
      nameEn: 'Coral Breeze',
      price: 63,
      image: 'https://images.unsplash.com/photo-1702906260191-1291a78b93d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjaCUyMGNvcmFsJTIwcm9zZXMlMjBicmlkYWx8ZW58MXx8fHwxNTU3MTc2MzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.6,
      reviews: 93,
      description: 'ورود مرجانية رقيقة بلمسة من الخوخي تعكس نعومة الصباح الباكر وجمال شروق الشمس',
      descriptionEn: 'Delicate coral roses with peach touches reflecting the softness of early morning and the beauty of sunrise',
      category: 'elegant',
      features: ['19 وردة مرجانية فريدة', 'تدرج لوني طبيعي جميل', 'مناسبة للمناسبات الصباحية', 'تحفز ��لشعور بالانتعاش']
    },

    // Premium Vase Arrangements
    {
      id: '12',
      name: 'تحفة الكريستال',
      nameEn: 'Crystal Masterpiece',
      price: 135,
      image: 'https://images.unsplash.com/photo-1717001393306-4a430ebdd615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmbG93ZXIlMjBhcnJhbmdlbWVudCUyMHZhc2V8ZW58MXx8fHwxNzU3MTc2MzI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.9,
      reviews: 67,
      description: 'تنسيق فني راقي في مزهرية كريستالية فاخرة، يجمع بين أفخر أنواع الورود في تصميم معماري مذهل',
      descriptionEn: 'Refined artistic arrangement in luxury crystal vase, combining finest rose varieties in stunning architectural design',
      category: 'premium',
      features: ['مزهرية كريستال أصلية', '30 وردة من أنواع مختلفة', 'تصميم هندسي احترافي', 'قطعة ديكور دائمة']
    },

    // Single Rose & Mini Collection
    {
      id: '13',
      name: 'وردة الصمت',
      nameEn: 'Rose of Silence',
      price: 15,
      image: 'https://images.unsplash.com/photo-1698045365336-bc1820d43470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5nbGUlMjByb3NlJTIwZWxlZ2FudCUyMHJvbWFudGljfGVufDF8fHx8MTc1NzE3NjMyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.4,
      reviews: 234,
      description: 'وردة واحدة مثالية تحمل في طياتها معاني كثيرة، بساطة تتكلم أبلغ من الكلام',
      descriptionEn: 'One perfect rose carrying many meanings within, simplicity that speaks louder than words',
      category: 'single',
      features: ['وردة واحدة مختارة بعناية', 'تغليف أنيق بسيط', 'مناسبة للمفاجآت البسيطة', 'رسالة حب صامتة']
    },
    {
      id: '14',
      name: 'باقة الأطفال',
      nameEn: 'Kids Bouquet',
      price: 25,
      image: 'https://images.unsplash.com/photo-1577563847084-3be2350d9a3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwcm9zZXMlMjBtaW5pJTIwYm91cXVldCUyMGN1dGV8ZW58MXx8fHwxNzU3MTc2MzMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8,
      reviews: 178,
      description: 'ورود صغيرة لطيفة مصممة خصيصاً للأطفال، تحمل البراءة والفرح في كل بتلة',
      descriptionEn: 'Small cute roses specially designed for children, carrying innocence and joy in every petal',
      category: 'mini',
      features: ['12 وردة صغيرة ملونة', 'آمنة تماماً للأطفال', 'تصميم مرح ومبهج', 'تعلم الأطفال حب الطبيعة']
    },

    // Special Occasion Collection
    {
      id: '15',
      name: 'عبق الجنة المطور',
      nameEn: 'Enhanced Heavenly Fragrance',
      price: 78,
      image: 'https://images.unsplash.com/photo-1751812393322-eabf4624e379?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBzaG9wJTIwZmxvcmlzdCUyMGFycmFuZ2VtZW50fGVufDF8fHx8MTc1NzA5NTQ0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.7,
      reviews: 198,
      description: 'نسخة محسنة من باقتنا الشهيرة، تجمع أروع الورود العطرة مع لمسات إضافية من الأناقة والتميز',
      descriptionEn: 'Enhanced version of our famous bouquet, combining most wonderful fragrant roses with additional touches of elegance and distinction',
      category: 'mixed',
      features: ['26 وردة متنوعة الألو��ن', 'عطر طبيعي مكثف', 'أوراق ديكور إضافية', 'تغليف احترافي مطور']
    }
  ]
};

const translations = {
  ar: {
    // Section titles
    featuredProducts: 'منتجاتنا المميزة',
    featuredProductsEn: 'Our Featured Products',
    featuredDesc: 'اكتشف مجموعتنا المختارة بعناية من أجمل الورود التي تعبر عن مشاعرك بأصدق الطرق',
    
    ourStory: 'قصتنا',
    ourStoryEn: 'Our Story',
    storyDesc: 'بدأت رحلتنا من حب عميق للجمال والطبيعة، حيث نسعى لنشر السعادة من خلال أروع الورود',
    
    // Enhanced Story Content
    storyTitle: 'رحلة من القلب إلى القلب',
    storyTitleEn: 'A Journey from Heart to Heart',
    storyIntro: 'في عام 2008، بدأت قصتنا برؤية بسيطة: جعل كل لحظة مميزة من خلال جمال الورود الطبيعية',
    storyIntroEn: 'In 2008, our story began with a simple vision: making every moment special through the beauty of natural roses',
    
    storyPara1: 'ما بدأ كحلم صغير في محل متواضع، نما ليصبح واحداً من أكثر متاجر الورود ثقة في المنطقة. نؤمن أن كل وردة تحمل رسالة، وكل باقة تروي قصة حب وتقدير.',
    storyPara1En: 'What started as a small dream in a humble shop has grown to become one of the most trusted flower stores in the region. We believe every rose carries a message, and every bouquet tells a story of love and appreciation.',
    
    storyPara2: 'اليوم، نفتخر بأننا نخدم أكثر من 50,000 عميل سعيد، ونقدم أكثر من 100 نوع مختلف من الورود المستوردة من أجمل حدائق العالم.',
    storyPara2En: 'Today, we proudly serve over 50,000 happy customers, offering more than 100 different varieties of roses imported from the world\'s most beautiful gardens.',
    
    storyPara3: 'نحن لسنا مجرد متجر ورود، بل شركاء في لحظاتكم السعيدة. من الخطوبات إلى الأعراس، من الاحتفالات إلى لحظات الاعتذار، نحن هنا لنجعل كل لحظة لا تُنسى.',
    storyPara3En: 'We are not just a flower store, but partners in your happy moments. From engagements to weddings, from celebrations to moments of apology, we are here to make every moment unforgettable.',
    
    // Timeline
    timeline: {
      year1: '2008',
      year1Title: 'البداية المتواضعة',
      year1TitleEn: 'Humble Beginning',
      year1Desc: 'افتتاح أول متجر صغير بـ 15 نوع من الورود',
      year1DescEn: 'Opening first small store with 15 rose varieties',
      
      year2: '2012',
      year2Title: 'التوسع الأول',
      year2TitleEn: 'First Expansion',
      year2Desc: 'إضافة خدمة التوصيل والشراكة مع مزارع محلية',
      year2DescEn: 'Adding delivery service and partnering with local farms',
      
      year3: '2018',
      year3Title: 'الرقمنة والابتكار',
      year3TitleEn: 'Digitalization & Innovation',
      year3Desc: 'إطلاق المنصة الرقمية والذكاء الاصطناعي',
      year3DescEn: 'Launching digital platform and AI integration',
      
      year4: '2024',
      year4Title: 'الريادة والامتياز',
      year4TitleEn: 'Leadership & Excellence',
      year4Desc: 'أكبر شبكة ورود في المنطقة مع 50+ متجر',
      year4DescEn: 'Largest flower network in region with 50+ stores'
    },
    
    // Achievements
    achievements: {
      customers: '50,000+',
      customersLabel: 'عميل سعيد',
      customersLabelEn: 'Happy Customers',
      
      varieties: '100+',
      varietiesLabel: 'نوع وردة',
      varietiesLabelEn: 'Rose Varieties',
      
      experience: '15+',
      experienceLabel: 'سنة خبرة',
      experienceLabelEn: 'Years Experience',
      
      awards: '25+',
      awardsLabel: 'جائزة تميز',
      awardsLabelEn: 'Excellence Awards',
      
      delivery: '99.8%',
      deliveryLabel: 'نسبة التوصيل في الموعد',
      deliveryLabelEn: 'On-Time Delivery Rate',
      
      satisfaction: '4.9/5',
      satisfactionLabel: 'تقييم الرضا',
      satisfactionLabelEn: 'Satisfaction Rating'
    },
    
    // Values
    values: {
      quality: {
        title: 'الجودة أولاً',
        titleEn: 'Quality First',
        desc: 'نختار كل وردة بعناية فائقة'
      },
      care: {
        title: 'الاهتمام بالتفاصيل',
        titleEn: 'Attention to Detail',
        desc: 'كل باقة تحفة فنية مميزة'
      },
      innovation: {
        title: 'الابتكار المستمر',
        titleEn: 'Continuous Innovation',
        desc: 'نواكب أحدث التقنيات والاتجاهات'
      }
    },
    
    whyUs: 'لماذا نحن',
    whyUsEn: 'Why Choose Us',
    whyDesc: 'نتميز بالجودة العالية والخدمة المتميزة التي تضمن وصول الورود إليك في أفضل حالة',

    testimonials: 'معرض الورود المميزة',
    testimonialsEn: 'Featured Flower Gallery',
    testimonialsDesc: 'اكتشف تشكيلتنا الفاخرة من أروع الترتيبات الزهرية المختارة بعناية لجميع المناسبات',

    roseBouquets: 'باقات الورود',
    roseBouquetsEn: 'Rose Bouquets',
    bouquetsDesc: 'باقات متنوعة من أجمل الورود المختارة بعناية لتناسب جميع المناسبات والأذواق',

    contactUs: 'تواصل معنا',
    contactUsEn: 'Contact Us',

    // Features
    features: {
      quality: {
        title: 'جودة عالية',
        titleEn: 'High Quality',
        desc: 'ورود طازجة مختارة بعناية'
      },
      delivery: {
        title: 'توصيل سريع',
        titleEn: 'Fast Delivery', 
        desc: 'توصيل في نفس اليوم داخل المدينة'
      },
      support: {
        title: 'دعم 24/7',
        titleEn: '24/7 Support',
        desc: 'فريق دعم متاح في أي وقت'
      },
      guarantee: {
        title: 'ضمان الجودة',
        titleEn: 'Quality Guarantee',
        desc: 'ضمان استبدال في حالة عدم الرضا'
      }
    },

    // Buttons
    viewAll: 'عرض الكل',
    learnMore: 'تعرف أكثر',
    orderNow: 'اطلب الآ��',
    callUs: 'اتصل بنا',

    // Messages
    addedToCart: 'تم إضافة المنتج إلى السلة بنجاح!'
  },
  en: {
    // Section titles
    featuredProducts: 'Our Featured Products',
    featuredProductsEn: 'Our Featured Products',
    featuredDesc: 'Discover our carefully selected collection of the most beautiful roses that express your feelings in the most authentic ways',
    
    ourStory: 'Our Story',
    ourStoryEn: 'Our Story',
    storyDesc: 'Our journey began from a deep love for beauty and nature, where we strive to spread happiness through the most wonderful roses',
    
    // Enhanced Story Content
    storyTitle: 'A Journey from Heart to Heart',
    storyTitleEn: 'A Journey from Heart to Heart',
    storyIntro: 'In 2008, our story began with a simple vision: making every moment special through the beauty of natural roses',
    storyIntroEn: 'In 2008, our story began with a simple vision: making every moment special through the beauty of natural roses',
    
    storyPara1: 'What started as a small dream in a humble shop has grown to become one of the most trusted flower stores in the region. We believe every rose carries a message, and every bouquet tells a story of love and appreciation.',
    storyPara1En: 'What started as a small dream in a humble shop has grown to become one of the most trusted flower stores in the region. We believe every rose carries a message, and every bouquet tells a story of love and appreciation.',
    
    storyPara2: 'Today, we proudly serve over 50,000 happy customers, offering more than 100 different varieties of roses imported from the world\'s most beautiful gardens.',
    storyPara2En: 'Today, we proudly serve over 50,000 happy customers, offering more than 100 different varieties of roses imported from the world\'s most beautiful gardens.',
    
    storyPara3: 'We are not just a flower store, but partners in your happy moments. From engagements to weddings, from celebrations to moments of apology, we are here to make every moment unforgettable.',
    storyPara3En: 'We are not just a flower store, but partners in your happy moments. From engagements to weddings, from celebrations to moments of apology, we are here to make every moment unforgettable.',
    
    // Timeline
    timeline: {
      year1: '2008',
      year1Title: 'Humble Beginning',
      year1TitleEn: 'Humble Beginning',
      year1Desc: 'Opening first small store with 15 rose varieties',
      year1DescEn: 'Opening first small store with 15 rose varieties',
      
      year2: '2012',
      year2Title: 'First Expansion',
      year2TitleEn: 'First Expansion',
      year2Desc: 'Adding delivery service and partnering with local farms',
      year2DescEn: 'Adding delivery service and partnering with local farms',
      
      year3: '2018',
      year3Title: 'Digitalization & Innovation',
      year3TitleEn: 'Digitalization & Innovation',
      year3Desc: 'Launching digital platform and AI integration',
      year3DescEn: 'Launching digital platform and AI integration',
      
      year4: '2024',
      year4Title: 'Leadership & Excellence',
      year4TitleEn: 'Leadership & Excellence',
      year4Desc: 'Largest flower network in region with 50+ stores',
      year4DescEn: 'Largest flower network in region with 50+ stores'
    },
    
    // Achievements
    achievements: {
      customers: '50,000+',
      customersLabel: 'Happy Customers',
      customersLabelEn: 'Happy Customers',
      
      varieties: '100+',
      varietiesLabel: 'Rose Varieties',
      varietiesLabelEn: 'Rose Varieties',
      
      experience: '15+',
      experienceLabel: 'Years Experience',
      experienceLabelEn: 'Years Experience',
      
      awards: '25+',
      awardsLabel: 'Excellence Awards',
      awardsLabelEn: 'Excellence Awards',
      
      delivery: '99.8%',
      deliveryLabel: 'On-Time Delivery Rate',
      deliveryLabelEn: 'On-Time Delivery Rate',
      
      satisfaction: '4.9/5',
      satisfactionLabel: 'Satisfaction Rating',
      satisfactionLabelEn: 'Satisfaction Rating'
    },
    
    // Values
    values: {
      quality: {
        title: 'Quality First',
        titleEn: 'Quality First',
        desc: 'We select every rose with exceptional care'
      },
      care: {
        title: 'Attention to Detail',
        titleEn: 'Attention to Detail',
        desc: 'Every bouquet is a unique masterpiece'
      },
      innovation: {
        title: 'Continuous Innovation',
        titleEn: 'Continuous Innovation',
        desc: 'We embrace latest technologies and trends'
      }
    },
    
    whyUs: 'Why Choose Us',
    whyUsEn: 'Why Choose Us',
    whyDesc: 'We excel in high quality and outstanding service that ensures roses reach you in the best condition',

    testimonials: 'Featured Flower Gallery',
    testimonialsEn: 'Featured Flower Gallery', 
    testimonialsDesc: 'Discover our luxury collection of stunning floral arrangements carefully selected for all occasions',

    roseBouquets: 'Rose Bouquets',
    roseBouquetsEn: 'Rose Bouquets',
    bouquetsDesc: 'Diverse bouquets of the most beautiful roses carefully selected to suit all occasions and tastes',

    contactUs: 'Contact Us',
    contactUsEn: 'Contact Us',

    // Features
    features: {
      quality: {
        title: 'High Quality',
        titleEn: 'High Quality',
        desc: 'Fresh roses carefully selected'
      },
      delivery: {
        title: 'Fast Delivery',
        titleEn: 'Fast Delivery',
        desc: 'Same day delivery within the city'
      },
      support: {
        title: '24/7 Support', 
        titleEn: '24/7 Support',
        desc: 'Support team available anytime'
      },
      guarantee: {
        title: 'Quality Guarantee',
        titleEn: 'Quality Guarantee',
        desc: 'Replacement guarantee if not satisfied'
      }
    },

    // Buttons
    viewAll: 'View All',
    learnMore: 'Learn More', 
    orderNow: 'Order Now',
    callUs: 'Call Us',

    // Messages
    addedToCart: 'Product added to cart successfully!'
  }
};

function AppContent() {
  const { language } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [cart, setCart] = useState<string[]>([]);
  const t = translations[language];
  const isArabic = language === 'ar';

  const handleAddToCart = (productId: string) => {
    setCart(prev => [...prev, productId]);
    toast.success(t.addedToCart);
  };

  const features = [
    {
      icon: Award,
      title: t.features.quality.title,
      titleEn: t.features.quality.titleEn,
      desc: t.features.quality.desc,
      color: 'text-yellow-600'
    },
    {
      icon: Truck,
      title: t.features.delivery.title,
      titleEn: t.features.delivery.titleEn,
      desc: t.features.delivery.desc,
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      title: t.features.support.title,
      titleEn: t.features.support.titleEn,
      desc: t.features.support.desc,
      color: 'text-green-600'
    },
    {
      icon: Shield,
      title: t.features.guarantee.title,
      titleEn: t.features.guarantee.titleEn,
      desc: t.features.guarantee.desc,
      color: 'text-purple-600'
    }
  ];

  // Psychology-based content sections
  const psychologyFeatures = [
    {
      title: isArabic ? 'تأثير الألوان النفسي' : 'Psychological Impact of Colors',
      desc: isArabic ? 'الورود الحمراء تحفز المشاعر العاطفية، بينما الوردية تبث الهدوء والسكينة' : 'Red roses stimulate emotional feelings, while pink ones inspire calm and tranquility',
      icon: Heart,
      stat: '73%'
    },
    {
      title: isArabic ? 'تحسين الحالة المزاجية' : 'Mood Enhancement',
      desc: isArabic ? 'رؤية الورود تحفز إنتاج السيروتونين والدوبامين في الدماغ' : 'Seeing roses stimulates serotonin and dopamine production in the brain',
      icon: Sparkles,
      stat: '89%'
    },
    {
      title: isArabic ? 'تقليل التوتر' : 'Stress Reduction',
      desc: isArabic ? 'العطور الطبيعية للورود تساعد في خفض مستويات الكورتيزول' : 'Natural rose fragrances help reduce cortisol levels',
      icon: Leaf,
      stat: '64%'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar />
      <Navbar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <main className="pt-17">
        {/* 1. Hero Section */}
        <section id="home" className="min-h-screen">
          <Hero />
        </section>

        <SectionDivider variant="gradient" />

        {/* 2. Featured Products Section */}
        <Section 
          id="featured" 
          title={t.featuredProducts}
          titleEn={t.featuredProductsEn}
          subtitle={t.featuredDesc}
          subtitleEn={t.featuredDesc}
          background="gradient"
          titleVariant="premium"
        >

          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {productsData.ar.slice(0, 6).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard
                  {...product}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            ))}
          </div>
        </Section>

        <SectionDivider variant="elegant" />

        {/* 3. Our Story Section */}
        <section id="story" className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <SectionTitle
              title={t.ourStory}
              titleEn={t.ourStoryEn}
              subtitle={isArabic ? t.storyIntro : t.storyIntroEn}
              subtitleEn={isArabic ? t.storyIntro : t.storyIntroEn}
              variant="hero"
              alignment="center"
            />

            {/* Story Content */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Story Text */}
              <motion.div
                initial={{ opacity: 0, x: isArabic ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-foreground leading-relaxed">
                    {isArabic ? t.storyPara1 : t.storyPara1En}
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {isArabic ? t.storyPara2 : t.storyPara2En}
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {isArabic ? t.storyPara3 : t.storyPara3En}
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/50">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--theme-primary)] mb-1">50K+</div>
                    <div className="text-sm text-foreground">{isArabic ? 'عميل سعيد' : 'Happy Customers'}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--theme-secondary)] mb-1">15+</div>
                    <div className="text-sm text-foreground">{isArabic ? 'سنة خبرة' : 'Years Experience'}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[var(--theme-primary)] mb-1">100+</div>
                    <div className="text-sm text-foreground">{isArabic ? 'نوع وردة' : 'Rose Varieties'}</div>
                  </div>
                </div>
              </motion.div>

              {/* Story Images */}
              <motion.div
                initial={{ opacity: 0, x: isArabic ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <div className="group relative overflow-hidden rounded-2xl border-2 border-[var(--theme-primary)]/20 hover:border-[var(--theme-primary)] transition-all duration-500 cursor-pointer">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1622537537123-8e423ed5e2f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHJlY2VpdmluZyUyMGZsb3dlcnMlMjBoYXBweXxlbnwxfHx8fDE3NTcxNzc2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Happy customers"
                      className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-2 left-2 right-2 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <div className="bg-white/95 dark:bg-black/95 backdrop-blur-sm rounded-lg p-2 text-center">
                        <p className="text-xs font-medium text-foreground">
                          {isArabic ? 'عملاؤنا السعداء' : 'Happy Customers'}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group relative overflow-hidden rounded-2xl border-2 border-[var(--theme-secondary)]/20 hover:border-[var(--theme-secondary)] transition-all duration-500 cursor-pointer">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1613299894423-6a24c60a99e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBzaG9wJTIwdGVhbSUyMHdvcmtpbmclMjB0b2dldGhlcnxlbnwxfHx8fDE3NTcxNzc4MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Professional team"
                      className="w-full h-32 object-cover transition-all duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-1 left-1 right-1 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <div className="bg-white/95 dark:bg-black/95 backdrop-blur-sm rounded-md p-1 text-center">
                        <p className="text-xs font-medium text-foreground">
                          {isArabic ? 'فريقنا المحترف' : 'Expert Team'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8">
                  <div className="group relative overflow-hidden rounded-2xl border-2 border-gradient-to-r border-[var(--theme-primary)]/30 hover:border-[var(--theme-primary)] transition-all duration-500 cursor-pointer">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1693121907852-26ce967a9962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBnYXJkZW4lMjBmYXJtJTIwZ3Jvd2luZyUyMHJvc2VzfGVufDF8fHx8MTc1NzE3NzAxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Rose farm"
                      className="w-full h-60 object-cover transition-all duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-2 left-2 right-2 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <div className="bg-white/95 dark:bg-black/95 backdrop-blur-sm rounded-lg p-2 text-center">
                        <p className="text-xs font-medium text-foreground">
                          {isArabic ? 'مزارعنا الطبيعية' : 'Our Natural Gardens'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Values Section */}
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {Object.entries(t.values).map(([key, value], index) => {
                const icons = {
                  quality: Award,
                  care: Eye,
                  innovation: Lightbulb
                };
                const IconComponent = icons[key as keyof typeof icons];

                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-6 rounded-xl bg-background/50 backdrop-blur-sm border border-border/50 hover:border-[var(--theme-primary)]/50 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--theme-primary)]/10 flex items-center justify-center group-hover:bg-[var(--theme-primary)] transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-[var(--theme-primary)] group-hover:text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">{isArabic ? value.title : value.titleEn}</h4>
                    <p className="text-sm text-foreground">{value.desc}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Timeline */}
            <div className="mb-16">
              <motion.h4 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-center mb-8 text-foreground"
              >
                {isArabic ? 'رحلتنا عبر السنين' : 'Our Journey Through the Years'}
              </motion.h4>

              <div className="grid md:grid-cols-4 gap-4">
                {Object.entries(t.timeline).reduce((acc, [key, value], index) => {
                  if (key.includes('year') && !key.includes('Title') && !key.includes('Desc')) {
                    const yearKey = key;
                    const titleKey = `${yearKey}Title${isArabic ? '' : 'En'}`;
                    const descKey = `${yearKey}Desc${isArabic ? '' : 'En'}`;
                    
                    acc.push(
                      <motion.div
                        key={yearKey}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="text-center"
                      >
                        <Card className="p-4 h-full bg-background/70 backdrop-blur-sm border-border/50 hover:border-[var(--theme-primary)]/50 transition-all duration-300 cursor-pointer">
                          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[var(--theme-primary)]/10 flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-[var(--theme-primary)]" />
                          </div>
                          <div className="text-xl font-bold text-[var(--theme-primary)] mb-2">{value}</div>
                          <h5 className="font-semibold mb-2 text-foreground text-sm">{t.timeline[titleKey]}</h5>
                          <p className="text-foreground text-xs">{t.timeline[descKey]}</p>
                        </Card>
                      </motion.div>
                    );
                  }
                  return acc;
                }, [] as JSX.Element[])}
              </div>
            </div>

            {/* Call to Action */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center bg-gradient-to-r from-[var(--theme-primary)]/10 to-[var(--theme-secondary)]/10 rounded-2xl p-8"
            >
              <h4 className="text-2xl font-bold mb-4 text-foreground">
                {isArabic ? 'كن جزءاً من قصتنا' : 'Be Part of Our Story'}
              </h4>
              <p className="text-foreground mb-6 max-w-2xl mx-auto">
                {isArabic 
                  ? 'انضم إلى آلاف العملاء الذين اختاروا الجودة والأناقة. دعنا نساعدك في جعل لحظاتك الخاصة لا تُنسى.' 
                  : 'Join thousands of customers who chose quality and elegance. Let us help you make your special moments unforgettable.'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-white cursor-pointer"
                >
                  <Heart className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
                  {isArabic ? 'تسوق الآن' : 'Shop Now'}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-[var(--theme-primary)] text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white cursor-pointer"
                >
                  <Phone className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
                  {t.callUs}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider variant="dotted" />

        {/* 4. Why Choose Us Section */}
        <Section 
          id="why" 
          title={t.whyUs}
          titleEn={t.whyUsEn}
          subtitle={t.whyDesc}
          subtitleEn={t.whyDesc}
          titleVariant="elegant"
        >

          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center bg-card/50 backdrop-blur-sm border-border/50 hover:border-[var(--theme-primary)]/50 transition-all duration-300 h-full cursor-pointer">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${feature.color} bg-current/10 flex items-center justify-center`}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold mb-3">{isArabic ? feature.title : feature.titleEn}</h3>
                  <p className="text-foreground">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Psychology Section */}
          <div className="bg-gradient-to-r from-[var(--theme-primary)]/10 to-[var(--theme-secondary)]/10 rounded-2xl p-8 lg:p-12">
            <div className="text-center mb-12">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent">
                {isArabic ? 'علم نفس الورود' : 'Psychology of Roses'}
              </h3>
              <p className="text-foreground text-lg">
                {isArabic ? 'كيف تؤثر الورود على صحتنا النفسية والعاطفية' : 'How roses affect our psychological and emotional health'}
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {psychologyFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--theme-primary)] text-white flex items-center justify-center">
                    <feature.icon className="w-10 h-10" />
                  </div>
                  <div className="text-3xl font-bold text-[var(--theme-primary)] mb-2">{feature.stat}</div>
                  <h4 className="font-semibold mb-3">{feature.title}</h4>
                  <p className="text-foreground">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        <SectionDivider variant="default" />

        {/* 5. Featured Flower Gallery Section */}
        <Section 
          id="testimonials" 
          title={t.testimonials}
          titleEn={t.testimonialsEn}
          subtitle={t.testimonialsDesc}
          subtitleEn={t.testimonialsDesc}
          background="muted"
          titleVariant="elegant"
        >

          
          <AdvancedSlider 
            autoPlay={true}
            autoPlayInterval={6000}
            showDots={true}
            showArrows={true}
            slidesToShow={3}
            infinite={true}
          />
        </Section>

        <SectionDivider variant="gradient" />

        {/* 6. Rose Bouquets Section */}
        <Section 
          id="bouquets" 
          title={t.roseBouquets}
          titleEn={t.roseBouquetsEn}
          subtitle={t.bouquetsDesc}
          subtitleEn={t.bouquetsDesc}
          titleVariant="premium"
        >

          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsData.ar.filter(p => ['romantic', 'elegant', 'wedding'].includes(p.category)).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <BouquetCard
                  {...product}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            ))}
          </div>
        </Section>

        <SectionDivider variant="elegant" />

        {/* 7. Contact Section */}
        <Section 
          id="contact" 
          title={t.contactUs}
          titleEn={t.contactUsEn}
          titleVariant="default"
        >
          <ContactForm />
        </Section>
      </main>
      
      <Toaster 
        position="top-right"
        dir={isArabic ? 'rtl' : 'ltr'}
        richColors 
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}