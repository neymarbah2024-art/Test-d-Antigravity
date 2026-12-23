import React, { useState, useEffect } from 'react';
import { Moon, Sun, FileDown, Menu, X, Globe } from 'lucide-react';
import MonogramLogo from './MonogramLogo';

export default function Navbar({
  lang,
  setLang,
  darkMode,
  setDarkMode,
  t,
  onDownloadPdf,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#education', label: t.nav.education },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-obsidian/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/[0.08] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand / Monogram */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <MonogramLogo
            size={38}
            className="transition-transform duration-300 group-hover:scale-105 shadow-glow-sm rounded-xl"
          />
          <div className="hidden sm:block">
            <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              Boubacar Bah
            </span>
            <span className="block text-[11px] font-mono text-electric-600 dark:text-electric-400">
              Tech &amp; SaaS
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.07] rounded-full px-2 py-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-full hover:bg-white dark:hover:bg-white/[0.06] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Language Switch */}
          <button
            type="button"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium border border-slate-200 dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-electric-500/50 transition-colors"
            aria-label="Changer de langue"
          >
            <Globe className="w-3.5 h-3.5 text-electric-500 dark:text-electric-400" />
            <span>{lang.toUpperCase()}</span>
          </button>

          {/* Theme Switch */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:border-electric-500/50 transition-colors"
            aria-label={darkMode ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Download PDF */}
          <button
            type="button"
            onClick={onDownloadPdf}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-electric-600 hover:bg-electric-500 text-white shadow-glow-sm transition-all"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{t.nav.downloadPdf}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 dark:bg-surface/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/[0.08] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onDownloadPdf();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-electric-600 text-white"
          >
            <FileDown className="w-4 h-4" />
            <span>{t.nav.downloadPdf}</span>
          </button>
        </div>
      )}
    </header>
  );
}
