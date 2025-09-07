import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useTheme, colorSchemes } from './ThemeProvider';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Heart, Star, ShoppingCart, RotateCcw, Leaf, Sparkles, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const translations = {
  ar: {
    addToCart: 'إضافة للسلة',
    from: 'من',
    rating: 'تقييم',
    reviews: 'مراجعة',
    viewDetails: 'عرض التفاصيل',
    clickForDetails: 'اضغط للتفاصيل',
    backToFront: 'العودة للواجهة',
    flowerCare: 'نصائح العناية',
    perfectFor: 'مثالي لـ',
    ingredients: 'المكونات',
    careGuide: 'دليل العناية'
  },
  en: {
    addToCart: 'Add to Cart',
    from: 'From',
    rating: 'Rating',
    reviews: 'reviews',
    viewDetails: 'View Details',
    clickForDetails: 'Click for Details',
    backToFront: 'Back to Front',
    flowerCare: 'Care Tips',
    perfectFor: 'Perfect For',
    ingredients: 'Ingredients',
    careGuide: 'Care Guide'
  }
};

interface ProductCardProps {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  descriptionEn: string;
  onAddToCart: (id: string) => void;
}

export function ProductCard({ 
  id, 
  name, 
  nameEn, 
  price, 
  image, 
  rating, 
  reviews, 
  description, 
  descriptionEn, 
  onAddToCart 
}: ProductCardProps) {
  const { language, colorScheme } = useTheme();
  const t = translations[language];
  const isArabic = language === 'ar';
  const [isFlipped, setIsFlipped] = useState(false);

  // Care tips and flower details for the back
  const flowerDetails = {
    careInstructions: isArabic ? 
      'اقطع السيقان بزاوية 45 درجة تحت الماء الجاري، ضع في إناء نظيف مع ماء بارد، غير الماء كل 2-3 أيام' :
      'Cut stems at 45° angle under running water, place in clean vase with cold water, change water every 2-3 days',
    
    perfectFor: isArabic ? 
      'المناسبات الرومانسية، أعياد الميلاد، الاحتفالات الخاصة، إهداء الأحباب' :
      'Romantic occasions, birthdays, special celebrations, gifts for loved ones',
    
    ingredients: isArabic ?
      'ورود طبيعية، أوراق خضراء طازجة، تغليف أنيق، بطاقة معايدة مجانية' :
      'Natural roses, fresh green leaves, elegant wrapping, free greeting card'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group cursor-pointer h-[480px]"
      style={{ perspective: '1000px' }}
    >
      {/* Flip Container */}
      <div 
        className="relative w-full h-full transition-transform duration-700 ease-in-out"
        style={{ 
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* FRONT FACE */}
        <Card 
          className="absolute inset-0 overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-[var(--theme-primary)] transition-all duration-300 w-full h-full"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          {/* Image Container */}
          <div className="relative overflow-hidden h-48">
            <ImageWithFallback
              src={image}
              alt={isArabic ? name : nameEn}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Favorite Button */}
            <motion.button
              onClick={(e) => e.stopPropagation()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-3 right-3 rtl:left-3 rtl:right-auto w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer z-10"
            >
              <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
            </motion.button>

            {/* Rating Badge */}
            <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1 rtl:space-x-reverse shadow-sm z-10">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm font-medium">{rating}</span>
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content */}
          <div className="p-4 space-y-3 h-[calc(100%-12rem)] flex flex-col justify-between">
            <div className="space-y-3">
              {/* Title */}
              <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-[var(--theme-primary)] transition-colors">
                {isArabic ? name : nameEn}
              </h3>

              {/* Description */}
              <p className="text-sm text-foreground line-clamp-2">
                {isArabic ? description : descriptionEn}
              </p>

              {/* Rating & Reviews */}
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs text-foreground">
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3 h-3 ${
                        star <= rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span>({reviews} {t.reviews})</span>
              </div>
            </div>

            {/* Price & Button */}
            <div className="flex items-center justify-between pt-3 border-t border-border/50">
              <div className="text-right rtl:text-left">
                <div className="text-sm text-foreground">{t.from}</div>
                <div 
                  className="text-lg font-semibold"
                  style={{ color: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
                >
                  ${price}
                </div>
              </div>

              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(id);
                }}
                size="sm"
                className="group/btn bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                style={{
                  backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})`,
                }}
              >
                <ShoppingCart className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 group-hover/btn:scale-110 transition-transform" />
                {t.addToCart}
              </Button>
            </div>

            {/* Flip Button at Bottom */}
            <div className="pt-3 mt-3 border-t border-border/50">
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(true);
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center space-x-2 rtl:space-x-reverse py-3 px-4 rounded-lg bg-gradient-to-r from-[var(--theme-primary)]/10 to-[var(--theme-secondary)]/10 border border-[var(--theme-primary)]/20 hover:border-[var(--theme-primary)]/40 transition-all duration-300 cursor-pointer group/flip"
              >
                <RotateCcw 
                  className="w-4 h-4 transition-all duration-300 group-hover/flip:rotate-180"
                  style={{ color: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
                />
                <span 
                  className="text-sm font-medium transition-colors"
                  style={{ color: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
                >
                  {t.clickForDetails}
                </span>
              </motion.button>
            </div>
          </div>
        </Card>

        {/* BACK FACE */}
        <Card 
          className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[var(--theme-primary)]/10 via-background to-[var(--theme-secondary)]/10 backdrop-blur-sm border-[var(--theme-primary)]/30 w-full h-full"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          {/* Back Header */}
          <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[var(--theme-primary)]/20 to-[var(--theme-secondary)]/20">
            {/* Decorative flower pattern background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_var(--theme-primary)_0%,_transparent_50%),radial-gradient(circle_at_80%_20%,_var(--theme-secondary)_0%,_transparent_50%)]" />
            </div>

            {/* Back button */}
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-3 left-3 rtl:right-3 rtl:left-auto w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer z-10"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </motion.button>

            {/* Flower images */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 opacity-30">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0] 
                    }}
                    transition={{ 
                      duration: 3 + i, 
                      repeat: Infinity, 
                      delay: i * 0.5 
                    }}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Title on back */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="font-semibold text-foreground text-center bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent">
                {isArabic ? name : nameEn}
              </h3>
            </div>
          </div>

          {/* Back Content */}
          <div className="p-4 space-y-4 h-[calc(100%-12rem)] flex flex-col justify-between">
            <div className="space-y-4">
              {/* Care Instructions */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})20` }}
                  >
                    <Leaf 
                      className="w-3 h-3"
                      style={{ color: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
                    />
                  </div>
                  <h4 className="font-medium text-sm">{t.careGuide}</h4>
                </div>
                <p className="text-xs text-foreground leading-relaxed">
                  {flowerDetails.careInstructions}
                </p>
              </div>

              {/* Perfect For */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `var(--theme-secondary, ${colorSchemes[colorScheme].secondary})20` }}
                  >
                    <Heart 
                      className="w-3 h-3"
                      style={{ color: `var(--theme-secondary, ${colorSchemes[colorScheme].secondary})` }}
                    />
                  </div>
                  <h4 className="font-medium text-sm">{t.perfectFor}</h4>
                </div>
                <p className="text-xs text-foreground leading-relaxed">
                  {flowerDetails.perfectFor}
                </p>
              </div>

              {/* Ingredients */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `var(--theme-accent, ${colorSchemes[colorScheme].accent})20` }}
                  >
                    <Sparkles 
                      className="w-3 h-3"
                      style={{ color: `var(--theme-accent, ${colorSchemes[colorScheme].accent})` }}
                    />
                  </div>
                  <h4 className="font-medium text-sm">{t.ingredients}</h4>
                </div>
                <p className="text-xs text-foreground leading-relaxed">
                  {flowerDetails.ingredients}
                </p>
              </div>
            </div>

            {/* Price & Add to Cart on Back */}
            <div className="pt-3 border-t border-border/50 flex items-center justify-between">
              <div 
                className="text-lg font-semibold"
                style={{ color: `var(--theme-primary, ${colorSchemes[colorScheme].primary})` }}
              >
                ${price}
              </div>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(id);
                }}
                size="sm"
                className="bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                style={{
                  backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})`,
                }}
              >
                <ShoppingCart className="w-4 h-4 mr-1 rtl:mr-0 rtl:ml-1" />
                {t.addToCart}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}