import React from 'react';
import { motion } from 'motion/react';
import { Heart, Star, ShoppingCart, Eye, Sparkles, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';

interface BouquetCardProps {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  descriptionEn: string;
  category: string;
  features: string[];
  onAddToCart: (id: string) => void;
}

export function BouquetCard({
  id,
  name,
  nameEn,
  price,
  image,
  rating,
  reviews,
  description,
  descriptionEn,
  category,
  features,
  onAddToCart
}: BouquetCardProps) {
  const { language } = useTheme();
  const isArabic = language === 'ar';

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'romantic': return Heart;
      case 'wedding': return Sparkles;
      case 'elegant': return Award;
      default: return Heart;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'romantic': return 'from-pink-500/20 to-red-500/20 border-pink-500/30';
      case 'wedding': return 'from-purple-500/20 to-indigo-500/20 border-purple-500/30';
      case 'elegant': return 'from-amber-500/20 to-orange-500/20 border-amber-500/30';
      default: return 'from-pink-500/20 to-red-500/20 border-pink-500/30';
    }
  };

  const CategoryIcon = getCategoryIcon(category);
  const categoryColorClass = getCategoryColor(category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      {/* Main Card Container */}
      <div className="bg-background/80 backdrop-blur-sm rounded-2xl border-2 border-border/50 overflow-hidden shadow-lg hover:shadow-2xl hover:border-[var(--theme-primary)]/50 transition-all duration-500">
        
        {/* Image Section */}
        <div className="relative overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={isArabic ? name : nameEn}
            className="w-full h-72 object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          />
          
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${categoryColorClass} backdrop-blur-sm border`}>
              <CategoryIcon className="w-4 h-4 text-[var(--theme-primary)]" />
              <span className="text-xs font-medium text-foreground">
                {category === 'romantic' && (isArabic ? 'رومانسي' : 'Romantic')}
                {category === 'wedding' && (isArabic ? 'زفاف' : 'Wedding')}
                {category === 'elegant' && (isArabic ? 'أنيق' : 'Elegant')}
              </span>
            </div>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/95 dark:bg-black/95 backdrop-blur-sm">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium text-foreground">{rating}</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 p-0 rounded-full bg-white/95 dark:bg-black/95 backdrop-blur-sm hover:bg-[var(--theme-primary)] hover:text-white transition-all duration-300"
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 p-0 rounded-full bg-white/95 dark:bg-black/95 backdrop-blur-sm hover:bg-[var(--theme-secondary)] hover:text-white transition-all duration-300"
              onClick={() => onAddToCart(id)}
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          {/* Title and Price */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg text-foreground mb-1 leading-tight">
                {isArabic ? name : nameEn}
              </h3>
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span>{rating}</span>
                <span>•</span>
                <span>{reviews} {isArabic ? 'تقييم' : 'reviews'}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-[var(--theme-primary)]">
                ${price}
              </div>
              <div className="text-xs text-foreground">
                {isArabic ? 'شامل التوصيل' : 'Free Delivery'}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-foreground leading-relaxed line-clamp-2">
            {isArabic ? description : descriptionEn}
          </p>

          {/* Features */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">
              {isArabic ? 'المميزات:' : 'Features:'}
            </h4>
            <div className="grid grid-cols-1 gap-1">
              {features.slice(0, 3).map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--theme-primary)]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              onClick={() => onAddToCart(id)}
              className="flex-1 bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-white transition-all duration-300 hover:scale-105"
            >
              <ShoppingCart className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" />
              {isArabic ? 'أضف للسلة' : 'Add to Cart'}
            </Button>
            <Button
              variant="outline"
              className="px-4 border-[var(--theme-primary)]/30 text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white transition-all duration-300"
            >
              <Heart className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Premium Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Floating Effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--theme-primary)]/10 to-[var(--theme-secondary)]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110" />
    </motion.div>
  );
}