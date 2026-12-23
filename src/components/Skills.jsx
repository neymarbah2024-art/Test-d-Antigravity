import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, BookOpen, HeartHandshake, Layers } from 'lucide-react';

export default function Skills({ data, lang, t }) {
  const { skills } = data;

  const categories = [
    {
      key: 'mastered',
      icon: CheckCircle2,
      accent: 'text-emerald-600 dark:text-emerald-400',
      badgeBg:
        'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
      items: skills.mastered[lang],
      ...t.skills.categories.mastered,
    },
    {
      key: 'practicing',
      icon: Cpu,
      accent: 'text-electric-600 dark:text-electric-400',
      badgeBg:
        'bg-electric-500/10 border-electric-500/25 text-electric-700 dark:text-electric-300',
      items: skills.practicing[lang],
      ...t.skills.categories.practicing,
    },
    {
      key: 'learning',
      icon: BookOpen,
      accent: 'text-amber-600 dark:text-amber-400',
      badgeBg:
        'bg-amber-500/10 border-amber-500/25 text-amber-700 dark:text-amber-300',
      items: skills.learning[lang],
      ...t.skills.categories.learning,
    },
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-electric-600 dark:text-electric-400 mb-2">
            <Layers className="w-3.5 h-3.5" />
            02 // Stack &amp; Mindset
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.skills.heading}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.skills.subheading}
          </p>
        </motion.div>

        {/* 3 Skill Categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-electric-500/30 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <Icon className={`w-5 h-5 ${cat.accent}`} />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-5">
                    {cat.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${cat.badgeBg}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card rounded-2xl p-6 sm:p-8 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <HeartHandshake className="w-5 h-5 text-electric-500 dark:text-electric-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.skills.softSkillsTitle}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {skills.softSkills[lang].map((quality) => (
              <span
                key={quality}
                className="px-3.5 py-2 rounded-xl text-sm font-medium bg-slate-100/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-200 hover:border-electric-500/40 transition-colors"
              >
                {quality}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
