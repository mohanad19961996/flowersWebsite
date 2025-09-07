import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useTheme, colorSchemes } from './ThemeProvider';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Phone, Mail, MapPin, Clock, Send, Heart } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const translations = {
  ar: {
    title: 'تواصل معنا',
    subtitle: 'نحن هنا لمساعدتك في اختيار الورود المثالية',
    form: {
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني', 
      phone: 'رقم الهاتف',
      subject: 'الموضوع',
      message: 'رسالتك',
      send: 'إرسال الرسالة',
      namePlaceholder: 'أدخل اسمك الكامل',
      emailPlaceholder: 'أدخل بريدك الإلكتروني',
      phonePlaceholder: 'أدخل رقم هاتفك',
      subjectPlaceholder: 'موضوع الرسالة',
      messagePlaceholder: 'اكتب رسالتك هنا...',
    },
    contact: {
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      address: 'العنوان',
      hours: 'ساعات العمل',
      phoneNumber: '+966 50 123 4567',
      emailAddress: 'hello@loveflower.com',
      addressText: 'شارع الملك فهد، الرياض، المملكة العربية السعودية',
      hoursText: 'الأحد - الخميس: 9:00 - 22:00\nالجمعة - السبت: 14:00 - 23:00'
    },
    success: 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.',
    psychologyTip: 'نصيحة نفسية: التعبير عن المشاعر من خلال الورود يقوي الروابط العاطفية بنسبة 85%'
  },
  en: {
    title: 'Contact Us',
    subtitle: 'We\'re here to help you choose the perfect roses',
    form: {
      name: 'Full Name',
      email: 'Email',
      phone: 'Phone Number',
      subject: 'Subject',
      message: 'Your Message',
      send: 'Send Message',
      namePlaceholder: 'Enter your full name',
      emailPlaceholder: 'Enter your email',
      phonePlaceholder: 'Enter your phone number',
      subjectPlaceholder: 'Message subject',
      messagePlaceholder: 'Write your message here...',
    },
    contact: {
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      hours: 'Business Hours',
      phoneNumber: '+966 50 123 4567',
      emailAddress: 'hello@loveflower.com',
      addressText: 'King Fahd Road, Riyadh, Saudi Arabia',
      hoursText: 'Sunday - Thursday: 9:00 AM - 10:00 PM\nFriday - Saturday: 2:00 PM - 11:00 PM'
    },
    success: 'Your message has been sent successfully! We will contact you soon.',
    psychologyTip: 'Psychology Tip: Expressing feelings through roses strengthens emotional bonds by 85%'
  }
};

export function ContactForm() {
  const { language, colorScheme } = useTheme();
  const t = translations[language];
  const isArabic = language === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success(t.success);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: t.contact.phone,
      value: t.contact.phoneNumber,
      color: 'text-blue-600'
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: t.contact.emailAddress,
      color: 'text-green-600'
    },
    {
      icon: MapPin,
      label: t.contact.address,
      value: t.contact.addressText,
      color: 'text-red-600'
    },
    {
      icon: Clock,
      label: t.contact.hours,
      value: t.contact.hoursText,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Psychology Tip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] px-6 py-3 rounded-full border border-[var(--theme-primary)]/20">
          <Heart className="w-5 h-5" />
          <span className="font-medium">{t.psychologyTip}</span>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: isArabic ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-secondary)] bg-clip-text text-transparent">{t.title}</h3>
            <p className="text-muted-foreground text-lg">{t.subtitle}</p>
          </div>

          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:border-[var(--theme-primary)]/50 transition-all duration-300">
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div 
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${info.color} bg-current/10`}
                    >
                      <info.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-2">{info.label}</h4>
                      <p className="text-muted-foreground whitespace-pre-line">{info.value}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: isArabic ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.form.name}
                  </label>
                  <Input
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.form.namePlaceholder}
                    required
                    className="bg-input-background border-[var(--theme-primary)]/20 focus:border-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.form.phone}
                  </label>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.form.phonePlaceholder}
                    required
                    className="bg-input-background border-[var(--theme-primary)]/20 focus:border-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t.form.email}
                </label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.form.emailPlaceholder}
                  required
                  className="bg-input-background border-[var(--theme-primary)]/20 focus:border-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t.form.subject}
                </label>
                <Input
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={t.form.subjectPlaceholder}
                  required
                  className="bg-input-background border-[var(--theme-primary)]/20 focus:border-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t.form.message}
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.form.messagePlaceholder}
                  required
                  rows={5}
                  className="bg-input-background border-[var(--theme-primary)]/20 focus:border-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all duration-300 resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full group relative overflow-hidden bg-[var(--theme-primary)] hover:bg-[var(--theme-secondary)] text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 py-3 cursor-pointer transform hover:scale-[1.02] hover:-translate-y-1 active:scale-[0.98] active:translate-y-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700 disabled:hover:scale-100 disabled:hover:translate-y-0"
                style={{
                  backgroundColor: `var(--theme-primary, ${colorSchemes[colorScheme].primary})`,
                  boxShadow: `0 20px 40px -12px var(--theme-primary, ${colorSchemes[colorScheme].primary})40`
                }}
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2 group-hover:scale-110 transition-transform" />
                    {t.form.send}
                  </>
                )}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}