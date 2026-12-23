import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { cvData, uiTranslations } from './data/cvData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EducationAndLanguages from './components/EducationAndLanguages';
import ContactSection from './components/ContactSection';
import PrintableCV from './components/PrintableCV';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('fr');
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bb-theme');
      if (saved === 'light') return false;
    }
    return true; // Mode sombre par défaut
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('bb-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('bb-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleDownloadPdf = () => {
    const previousTitle = document.title;
    document.title = 'CV_Boubacar_Bah';
    window.print();
    setTimeout(() => {
      document.title = previousTitle;
    }, 500);
  };

  const t = uiTranslations[lang];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 dark:bg-obsidian bg-grid-pattern text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Navbar
          lang={lang}
          setLang={setLang}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          t={t}
          onDownloadPdf={handleDownloadPdf}
        />

        <main className="no-print">
          <Hero data={cvData} lang={lang} t={t} />
          <About data={cvData} lang={lang} />
          <Skills data={cvData} lang={lang} t={t} />
          <Projects data={cvData} lang={lang} t={t} />
          <EducationAndLanguages data={cvData} lang={lang} t={t} />
          <ContactSection data={cvData} lang={lang} t={t} />
        </main>

        <Footer data={cvData} lang={lang} t={t} />

        {/* Dedicated A4 Print / PDF Version */}
        <PrintableCV data={cvData} lang={lang} t={t} />
      </div>
    </MotionConfig>
  );
}
