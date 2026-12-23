import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  MessageCircle,
  Mail,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import MonogramLogo from './MonogramLogo';

export default function Hero({ data, lang, t }) {
  const { identity } = data;
  const whatsappUrl = `https://wa.me/${identity.whatsappNumber}`;

  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-electric-500/15 dark:bg-electric-500/10 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-8 space-y-6"
          >
            {/* Location & Availability */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-electric-500 dark:text-electric-400" />
                {identity.location[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-electric-500/10 border border-electric-500/25 text-electric-600 dark:text-electric-400">
                <span className="w-1.5 h-1.5 rounded-full bg-electric-500 animate-pulse" />
                {identity.availabilityBadge[lang]}
              </span>
            </div>

            {/* Name & Title */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                {identity.fullName}
              </h1>
              <p className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-electric-600 via-sky-500 to-cyan-400 dark:from-electric-400 dark:via-sky-300 dark:to-cyan-200 bg-clip-text text-transparent">
                {identity.title[lang]}
              </p>
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {identity.tagline[lang]}
            </p>

            {/* 3 Pillars */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {identity.pillars[lang].map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-white dark:bg-surface border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 shadow-sm"
                >
                  <Sparkles className="w-3 h-3 text-electric-500 dark:text-electric-400" />
                  {pillar}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-electric-600 hover:bg-electric-500 text-white shadow-glow transition-all"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>

              <a
                href={`mailto:${identity.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/[0.1] transition-all"
              >
                <Mail className="w-4 h-4 text-electric-500 dark:text-electric-400" />
                <span>{t.hero.ctaContact}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Photo / Monogram Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-3xl p-1.5 bg-gradient-to-br from-electric-400/40 via-slate-300/30 to-transparent dark:from-electric-400/40 dark:via-white/10 dark:to-transparent shadow-glow">
              <div className="w-full h-full rounded-[20px] bg-white dark:bg-surface border border-slate-200/80 dark:border-white/[0.08] overflow-hidden flex flex-col items-center justify-center relative">
                {identity.photoUrl ? (
                  <img
                    src={identity.photoUrl}
                    alt={identity.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="p-6 text-center flex flex-col items-center justify-center space-y-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-electric-500/20 blur-2xl rounded-full" />
                      <MonogramLogo size={96} className="relative rounded-2xl shadow-glow-sm" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex items-center justify-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-electric-500 dark:text-electric-400" />
                        {t.hero.photoPlaceholderTitle}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {t.hero.photoPlaceholderHint}
                      </p>
                    </div>
                  </div>
                )}

                {/* Bottom subtle badge */}
                <div className="absolute bottom-3 inset-x-3 px-3 py-2 rounded-xl bg-white/90 dark:bg-obsidian/80 backdrop-blur-md border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-600 dark:text-slate-300">
                    Conakry, GN
                  </span>
                  <span className="font-mono font-semibold text-electric-600 dark:text-electric-400">
                    IA &amp; SaaS
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
