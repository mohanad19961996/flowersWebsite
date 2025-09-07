import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark';
type Language = 'ar' | 'en';
type ColorScheme = 'rose' | 'blue' | 'green' | 'purple' | 'orange' | 'teal';

interface ThemeContextType {
  theme: Theme;
  language: Language;
  colorScheme: ColorScheme;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  setColorScheme: (scheme: ColorScheme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const colorSchemes = {
  rose: {
    primary: '#e11d48',
    secondary: '#f43f5e',
    accent: '#fda4af'
  },
  blue: {
    primary: '#2563eb',
    secondary: '#3b82f6',
    accent: '#93c5fd'
  },
  green: {
    primary: '#059669',
    secondary: '#10b981',
    accent: '#6ee7b7'
  },
  purple: {
    primary: '#7c3aed',
    secondary: '#8b5cf6',
    accent: '#c4b5fd'
  },
  orange: {
    primary: '#ea580c',
    secondary: '#f97316',
    accent: '#fdba74'
  },
  teal: {
    primary: '#0d9488',
    secondary: '#14b8a6',
    accent: '#5eead4'
  }
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('ar');
  const [colorScheme, setColorScheme] = useState<ColorScheme>('rose');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Apply color scheme
    const colors = colorSchemes[colorScheme];
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', colors.primary);
    root.style.setProperty('--theme-secondary', colors.secondary);
    root.style.setProperty('--theme-accent', colors.accent);
  }, [theme, language, colorScheme]);

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      language, 
      colorScheme, 
      setTheme, 
      setLanguage, 
      setColorScheme 
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export { colorSchemes };