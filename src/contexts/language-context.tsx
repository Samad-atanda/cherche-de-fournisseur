"use client";
import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'fr' | 'es' | 'de';
type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  availableLanguages: Language[];
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  const availableLanguages: Language[] = ['en', 'fr', 'es', 'de'];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, availableLanguages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
