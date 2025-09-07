import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, ZoomIn, Eye, Heart, ShoppingCart, Filter, Grid, Maximize2, X, Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';

interface FlowerShowcase {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  image: string;
  thumbnails: string[];
  price: number;
  description: string;
  descriptionEn: string;
  features: string[];
  featuresEn: string[];
  colors: string[];
  occasion: string;
  occasionEn: string;
  rating: number;
  reviews: number;
  isFeatured: boolean;
  isNew: boolean;
}

const flowerShowcases: FlowerShowcase[] = [
  {
    id: '1',
    title: 'مجموعة الحب الملكي',
    titleEn: 'Royal Love Collection',
    category: 'رومانسي',
    categoryEn: 'Romantic',
    image: 'https://images.unsplash.com/photo-1654308118278-26805bb870d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGJvdXF1ZXQlMjBlbGVnYW50fGVufDF8fHx8MTc1NzA5NTQ0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    thumbnails: [
      'https://images.unsplash.com/photo-1683606720851-e708e24fb228?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGNsb3NlJTIwdXAlMjBkZXRhaWxzfGVufDF8fHx8MTc1NzE4MDgwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1550748726-26268dd3b313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlJTIwcGV0YWxzJTIwbWFjcm98ZW58MXx8fHwxNzU3MTgwODEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1701685810257-9a03544ab6cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGJvdXF1ZXQlMjBwYWNrYWdpbmd8ZW58MXx8fHwxNzU3MTgwODE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1612633354379-43378fe99798?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGFycmFuZ2VtZW50JTIwdmFzZXxlbnwxfHx8fDE3NTcxODA4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    price: 89,
    description: 'تشكيلة رائعة من الورود الحمراء الفاخرة مع لمسات ذهبية، مصممة خصيصاً للحظات الرومانسية الاستثنائية',
    descriptionEn: 'Magnificent collection of luxury red roses with golden touches, specially designed for exceptional romantic moments',
    features: ['24 وردة حمراء مختارة', 'تغليف فاخر مطلي بالذهب', 'بطاقة شخصية مجانية', 'توصيل VIP'],
    featuresEn: ['24 Selected Red Roses', 'Luxury Gold-Plated Packaging', 'Free Personal Card', 'VIP Delivery'],
    colors: ['أحمر داكن', 'ذهبي', 'أخضر زمردي'],
    occasion: 'حب ورومانسية',
    occasionEn: 'Love & Romance',
    rating: 4.9,
    reviews: 234,
    isFeatured: true,
    isNew: false
  },
  {
    id: '2',
    title: 'حديقة الأحلام البيضاء',
    titleEn: 'White Dream Garden',
    category: 'زفاف',
    categoryEn: 'Wedding',
    image: 'https://images.unsplash.com/photo-1559230813-144e7fa6015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwbHV4dXJ5JTIwYm91cXVldHxlbnwxfHx8fDE3NTcwOTU0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    thumbnails: [
      'https://images.unsplash.com/photo-1665862580432-03c6193d1e46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NTcxODA4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1694843752403-ec94864b0f59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwcGV0YWxzJTIwZGV0YWlsfGVufDF8fHx8MTc1NzE4MDgyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1700061955118-4c321eec3773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwd2VkZGluZyUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTgwODI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1559230813-144e7fa6015c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwbHV4dXJ5JTIwcGFja2FnaW5nfGVufDF8fHx8MTc1NzE4MDgzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    price: 145,
    description: 'ورود بيضاء نقية كالثلج مع أوراق خضراء طبيعية، تمثل الطهارة والبداية الجديدة في يوم الزفاف',
    descriptionEn: 'Pure white roses like snow with natural green leaves, representing purity and new beginnings on wedding day',
    features: ['30 وردة بيضاء نقية', 'تنسيق احترافي للعرائس', 'أوراق يوكاليبتوس طبيعية', 'صندوق كريستالي'],
    featuresEn: ['30 Pure White Roses', 'Professional Bridal Arrangement', 'Natural Eucalyptus Leaves', 'Crystal Box'],
    colors: ['أبيض ناصع', 'أخضر طبيعي', 'فضي'],
    occasion: 'زفاف وخطوبة',
    occasionEn: 'Wedding & Engagement',
    rating: 5.0,
    reviews: 189,
    isFeatured: true,
    isNew: true
  },
  {
    id: '3',
    title: 'سيمفونية الألوان',
    titleEn: 'Color Symphony',
    category: 'احتفالي',
    categoryEn: 'Celebration',
    image: 'https://images.unsplash.com/photo-1679678109868-cb5bd66d61dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXhlZCUyMGNvbG9yZnVsJTIwZmxvd2VycyUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTc2MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    thumbnails: [
      'https://images.unsplash.com/photo-1581938165093-050aeb5ef218?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMG1peGVkJTIwcm9zZXMlMjBkZXRhaWx8ZW58MXx8fHwxNzU3MTgwODM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1679678109868-cb5bd66d61dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXhlZCUyMGNvbG9yZnVsJTIwZmxvd2VycyUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTc2MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1665862580432-03c6193d1e46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NTcxODA4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1550748726-26268dd3b313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlJTIwcGV0YWxzJTIwbWFjcm98ZW58MXx8fHwxNzU3MTgwODEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    price: 72,
    description: 'مزيج ساحر من الألوان المتناغمة يخلق تجربة بصرية مذهلة تناسب جميع المناسبات السعيدة',
    descriptionEn: 'Enchanting blend of harmonious colors creating stunning visual experience perfect for all happy occasions',
    features: ['22 وردة متعددة الألوان', 'تنسيق احترافي للألوان', 'مناسبة للأطفال والكبار', 'تغليف ملون مبهج'],
    featuresEn: ['22 Multi-Color Roses', 'Professional Color Coordination', 'Suitable for All Ages', 'Cheerful Colorful Packaging'],
    colors: ['وردي', 'أصفر', 'برتقالي', 'بنفسجي'],
    occasion: 'احتفالات وأعياد ميلاد',
    occasionEn: 'Celebrations & Birthdays',
    rating: 4.8,
    reviews: 167,
    isFeatured: false,
    isNew: true
  },
  {
    id: '4',
    title: 'أناقة الشامبانيا',
    titleEn: 'Champagne Elegance',
    category: 'فاخر',
    categoryEn: 'Luxury',
    image: 'https://images.unsplash.com/photo-1632660055730-1f1941088b91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjBpdm9yeSUyMHJvc2VzJTIwd2VkZGluZyUyMGx1eHVyeXxlbnwxfHx8fDE3NTcxNzYzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    thumbnails: [
      'https://images.unsplash.com/photo-1724506366804-29cf79de26a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjByb3NlcyUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzU3MTgwODQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1632660055730-1f1941088b91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjBpdm9yeSUyMHJvc2VzJTIwd2VkZGluZyUyMGx1eHVyeXxlbnwxfHx8fDE3NTcxNzYzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1700061955118-4c321eec3773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwd2VkZGluZyUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTgwODI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1683606720851-e708e24fb228?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjByb3NlcyUyMGNsb3NlJTIwdXAlMjBkZXRhaWxzfGVufDF8fHx8MTc1NzE4MDgwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    price: 125,
    description: 'ورود شامبانيا بدرجات كريمية أنيقة، تجسد الفخامة والرقي في تصميم معماري مبتكر',
    descriptionEn: 'Champagne roses in elegant creamy tones, embodying luxury and sophistication in innovative architectural design',
    features: ['26 وردة شامبانيا فاخرة', 'تصميم معماري مبتكر', 'مزهرية كريستال أوروبية', 'ضمان لمدة أسبوعين'],
    featuresEn: ['26 Luxury Champagne Roses', 'Innovative Architectural Design', 'European Crystal Vase', 'Two-Week Guarantee'],
    colors: ['شامبانيا', 'كريمي', 'ذهبي فاتح'],
    occasion: 'مناسبات فاخرة وVIP',
    occasionEn: 'Luxury & VIP Occasions',
    rating: 4.9,
    reviews: 98,
    isFeatured: true,
    isNew: false
  },
  {
    id: '5',
    title: 'سحر الغروب',
    titleEn: 'Sunset Magic',
    category: 'رومانسي',
    categoryEn: 'Romantic',
    image: 'https://images.unsplash.com/photo-1695989636785-2c35fc7209e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjByb3NlcyUyMGF1dHVtbiUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTc2MzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    thumbnails: [
      'https://images.unsplash.com/photo-1660325364058-e4259640f196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjByb3NlcyUyMHN1bnNldCUyMGNvbG9yc3xlbnwxfHx8fDE3NTcxODA4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1695989636785-2c35fc7209e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjByb3NlcyUyMGF1dHVtbiUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTc2MzMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1724506366804-29cf79de26a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjByb3NlcyUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzU3MTgwODQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1581938165093-050aeb5ef218?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMG1peGVkJTIwcm9zZXMlMjBkZXRhaWx8ZW58MXx8fHwxNzU3MTgwODM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    price: 68,
    description: 'ألوان الغروب الدافئة في ورود برتقالية وخوخية تعكس جمال اللحظات الرومانسية المسائية',
    descriptionEn: 'Warm sunset colors in orange and peach roses reflecting the beauty of romantic evening moments',
    features: ['20 وردة بألوان الغروب', 'تدرج لوني طبيعي', 'عطر منعش ومميز', 'تغليف بألوان دافئة'],
    featuresEn: ['20 Sunset-Colored Roses', 'Natural Color Gradient', 'Fresh Distinctive Fragrance', 'Warm-Colored Packaging'],
    colors: ['برتقالي', 'خوخي', 'أصفر ذهبي'],
    occasion: 'لحظات رومانسية مسائية',
    occasionEn: 'Romantic Evening Moments',
    rating: 4.7,
    reviews: 145,
    isFeatured: false,
    isNew: false
  },
  {
    id: '6',
    title: 'الأرستقراطية البنفسجية',
    titleEn: 'Purple Aristocracy',
    category: 'أنيق',
    categoryEn: 'Elegant',
    image: 'https://images.unsplash.com/photo-1615927767643-6459df050039?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBsYXZlbmRlciUyMHJvc2VzJTIwd2VkZGluZ3xlbnwxfHx8fDE3NTcxNzYzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    thumbnails: [
      'https://images.unsplash.com/photo-1615927767643-6459df050039?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBsYXZlbmRlciUyMHJvc2VzJTIwZGV0YWlsfGVufDF8fHx8MTc1NzE4MDg0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1665862580432-03c6193d1e46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NTcxODA4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1660325364058-e4259640f196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjByb3NlcyUyMHN1bnNldCUyMGNvbG9yc3xlbnwxfHx8fDE3NTcxODA4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1700061955118-4c321eec3773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHJvc2VzJTIwd2VkZGluZyUyMGJvdXF1ZXR8ZW58MXx8fHwxNzU3MTgwODI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    price: 95,
    description: 'ورود بنفسجية نادرة تحمل في طياتها الغموض والأناقة الأرستقراطية للشخصيات المميزة',
    descriptionEn: 'Rare purple roses carrying mystery and aristocratic elegance for distinguished personalities',
    features: ['18 وردة بنفسجية نادرة', 'نوعية أوروبية فاخرة', 'عطر فريد ومنعش', 'تغليف ملكي أنيق'],
    featuresEn: ['18 Rare Purple Roses', 'Luxury European Variety', 'Unique Fresh Fragrance', 'Royal Elegant Packaging'],
    colors: ['بنفسجي داكن', 'لافندر', 'فضي'],
    occasion: 'شخصيات مميزة وVIP',
    occasionEn: 'Distinguished & VIP Personalities',
    rating: 4.8,
    reviews: 78,
    isFeatured: true,
    isNew: false
  }
];

interface AdvancedSliderProps {
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showThumbnails?: boolean;
  showFilters?: boolean;
  fullScreen?: boolean;
}

export function AdvancedSlider({
  autoPlay = true,
  autoPlayInterval = 8000,
  showThumbnails = true,
  showFilters = true,
  fullScreen = false
}: AdvancedSliderProps) {
  const { language } = useTheme();
  const isArabic = language === 'ar';
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedThumbnail, setSelectedThumbnail] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout>();

  const categories = [
    { id: 'all', label: isArabic ? 'الكل' : 'All' },
    { id: 'romantic', label: isArabic ? 'رومانسي' : 'Romantic' },
    { id: 'wedding', label: isArabic ? 'زفاف' : 'Wedding' },
    { id: 'luxury', label: isArabic ? 'فاخر' : 'Luxury' },
    { id: 'elegant', label: isArabic ? 'أنيق' : 'Elegant' },
    { id: 'celebration', label: isArabic ? 'احتفالي' : 'Celebration' }
  ];

  const filteredShowcases = selectedCategory === 'all' 
    ? flowerShowcases 
    : flowerShowcases.filter(item => 
        (isArabic ? item.category : item.categoryEn).toLowerCase().includes(selectedCategory)
      );

  const currentShowcase = filteredShowcases[currentIndex] || flowerShowcases[0];

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying && autoPlay && !isFullScreen) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % filteredShowcases.length);
        setSelectedThumbnail(0);
      }, autoPlayInterval);
    } else {
      clearInterval(autoPlayRef.current);
    }

    return () => clearInterval(autoPlayRef.current);
  }, [isPlaying, autoPlay, autoPlayInterval, filteredShowcases.length, isFullScreen]);

  const handlePrevious = useCallback(() => {
    setCurrentIndex(prev => prev === 0 ? filteredShowcases.length - 1 : prev - 1);
    setSelectedThumbnail(0);
  }, [filteredShowcases.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % filteredShowcases.length);
    setSelectedThumbnail(0);
  }, [filteredShowcases.length]);

  const handleDragEnd = useCallback((event: any, info: PanInfo) => {
    const threshold = 100;
    const { offset } = info;

    if (Math.abs(offset.x) > threshold) {
      if (offset.x > 0) {
        handlePrevious();
      } else {
        handleNext();
      }
    }
  }, [handlePrevious, handleNext]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setSelectedThumbnail(0);
  };

  const getCurrentImage = () => {
    if (selectedThumbnail > 0 && currentShowcase.thumbnails[selectedThumbnail - 1]) {
      return currentShowcase.thumbnails[selectedThumbnail - 1];
    }
    return currentShowcase.image;
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentIndex(0);
    setSelectedThumbnail(0);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <motion.div
        key={i}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: i * 0.1 }}
        className={`w-4 h-4 ${
          i < rating 
            ? 'text-yellow-400 fill-yellow-400' 
            : 'text-gray-300 fill-gray-300'
        }`}
      >
        ★
      </motion.div>
    ));
  };

  return (
    <div className="relative w-full">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
        <div>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl lg:text-3xl font-bold mb-2 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent"
          >
            {isArabic ? 'معرض الورود المتقدم' : 'Advanced Flower Gallery'}
          </motion.h3>
          <p className="text-foreground">
            {isArabic ? 'اكتشف تشكيلتنا الفاخرة من أروع الترتيبات الزهرية' : 'Discover our luxury collection of stunning floral arrangements'}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">



        </div>
      </div>

      {/* Category Filters */}
      {showFilters && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          <Filter className="w-5 h-5 text-[var(--theme-primary)] mr-2" />
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryChange(category.id)}
              className={`transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-[var(--theme-primary)] text-white hover:bg-[var(--theme-secondary)]'
                  : 'border-[var(--theme-primary)]/30 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </motion.div>
      )}

      {/* Main Gallery Container */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Image Display */}
        <div className="lg:col-span-2">
          <motion.div
            ref={sliderRef}
            className="relative group cursor-pointer"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            dragElastic={0.2}
          >
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--theme-primary)]/10 to-[var(--theme-secondary)]/10 p-2">
              <motion.div
                key={`${currentIndex}-${selectedThumbnail}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-xl"
              >
                <ImageWithFallback
                  src={getCurrentImage()}
                  alt={isArabic ? currentShowcase.title : currentShowcase.titleEn}
                  className="w-full h-96 lg:h-[500px] object-cover transition-all duration-700 group-hover:scale-105"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Image Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-white/95 dark:bg-black/95 backdrop-blur-md rounded-lg p-4">
                    <h4 className="font-bold text-lg mb-2">
                      {isArabic ? currentShowcase.title : currentShowcase.titleEn}
                    </h4>
                    <p className="text-sm text-foreground mb-3 line-clamp-2">
                      {isArabic ? currentShowcase.description : currentShowcase.descriptionEn}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold text-[var(--theme-primary)]">
                        ${currentShowcase.price}
                      </div>
                      <div className="flex items-center gap-1">
                        {renderStars(currentShowcase.rating)}
                        <span className="ml-2 text-sm text-foreground">
                          ({currentShowcase.reviews})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <Button
                    size="icon"
                    className="w-10 h-10 rounded-full bg-white/95 dark:bg-black/95 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white backdrop-blur-sm transition-all duration-300"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    className="w-10 h-10 rounded-full bg-white/95 dark:bg-black/95 text-[var(--theme-secondary)] hover:bg-[var(--theme-secondary)] hover:text-white backdrop-blur-sm transition-all duration-300"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    className="w-10 h-10 rounded-full bg-white/95 dark:bg-black/95 text-green-600 hover:bg-green-600 hover:text-white backdrop-blur-sm transition-all duration-300"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {currentShowcase.isNew && (
                    <Badge className="bg-green-500 text-white">
                      {isArabic ? 'جديد' : 'New'}
                    </Badge>
                  )}
                  {currentShowcase.isFeatured && (
                    <Badge className="bg-[var(--theme-primary)] text-white">
                      {isArabic ? 'مميز' : 'Featured'}
                    </Badge>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Navigation Arrows */}
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 dark:bg-black/95 backdrop-blur-sm border-[var(--theme-primary)]/30 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 dark:bg-black/95 backdrop-blur-sm border-[var(--theme-primary)]/30 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </motion.div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {filteredShowcases.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-[var(--theme-primary)] scale-125'
                    : 'bg-border hover:bg-[var(--theme-primary)]/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Product Details */}
          <Card className="p-6 bg-background/80 backdrop-blur-sm border-border/50">
            <div className="space-y-4">
              <div>
                <h4 className="text-xl font-bold mb-2">
                  {isArabic ? currentShowcase.title : currentShowcase.titleEn}
                </h4>
                <Badge variant="outline" className="border-[var(--theme-primary)]/30 text-[var(--theme-primary)]">
                  {isArabic ? currentShowcase.category : currentShowcase.categoryEn}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-[var(--theme-primary)]">
                  ${currentShowcase.price}
                </div>
                <div className="flex items-center gap-1">
                  {renderStars(currentShowcase.rating)}
                </div>
              </div>

              <p className="text-foreground leading-relaxed">
                {isArabic ? currentShowcase.description : currentShowcase.descriptionEn}
              </p>

              <div>
                <h5 className="font-semibold mb-3">
                  {isArabic ? 'المميزات:' : 'Features:'}
                </h5>
                <div className="space-y-2">
                  {(isArabic ? currentShowcase.features : currentShowcase.featuresEn).map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-foreground">
                  {isArabic ? 'الألوان:' : 'Colors:'}
                </span>
                {currentShowcase.colors.map((color, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {color}
                  </Badge>
                ))}
              </div>

              <div className="pt-4 space-y-3">
                <Button className="w-full bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-white">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {isArabic ? 'أضف للسلة' : 'Add to Cart'}
                </Button>
                <Button variant="outline" className="w-full border-[var(--theme-primary)]/30 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white">
                  <Eye className="w-4 h-4 mr-2" />
                  {isArabic ? 'عرض التفاصيل' : 'View Details'}
                </Button>
              </div>
            </div>
          </Card>

          {/* Thumbnails */}
          {showThumbnails && (
            <Card className="p-4 bg-background/80 backdrop-blur-sm border-border/50">
              <h5 className="font-semibold mb-4 flex items-center gap-2">
                <Grid className="w-4 h-4" />
                {isArabic ? 'المعاينات' : 'Preview Gallery'}
              </h5>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedThumbnail(0)}
                  className={`relative overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                    selectedThumbnail === 0
                      ? 'border-[var(--theme-primary)] scale-105'
                      : 'border-border hover:border-[var(--theme-primary)]/50'
                  }`}
                >
                  <ImageWithFallback
                    src={currentShowcase.image}
                    alt="Main"
                    className="w-full h-20 object-cover"
                  />
                  {selectedThumbnail === 0 && (
                    <div className="absolute inset-0 bg-[var(--theme-primary)]/20" />
                  )}
                </button>
                {currentShowcase.thumbnails.map((thumb, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedThumbnail(index + 1)}
                    className={`relative overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                      selectedThumbnail === index + 1
                        ? 'border-[var(--theme-primary)] scale-105'
                        : 'border-border hover:border-[var(--theme-primary)]/50'
                    }`}
                  >
                    <ImageWithFallback
                      src={thumb}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                    {selectedThumbnail === index + 1 && (
                      <div className="absolute inset-0 bg-[var(--theme-primary)]/20" />
                    )}
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Full Screen Modal */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsFullScreen(false)}
              className="absolute top-4 right-4 z-10 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </Button>
            
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full"
            >
              <ImageWithFallback
                src={getCurrentImage()}
                alt={isArabic ? currentShowcase.title : currentShowcase.titleEn}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}