import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Languages } from 'lucide-react';

export default function EducationAndLanguages({ data, lang, t }) {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-electric-600 dark:text-electric-400 mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            04 // Formation
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.education.heading}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.education.subheading}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-electric-500 dark:text-electric-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.education.eduTitle}
              </h3>
            </div>

            <div className="space-y-5">
              {data.education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      {edu.title[lang]}
                    </h4>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-electric-500/10 text-electric-700 dark:text-electric-300 border border-electric-500/20">
                      {edu.status[lang]}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                    {edu.institution[lang]}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {edu.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications & Languages */}
          <div className="lg:col-span-5 space-y-6">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="glass-card rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Award className="w-5 h-5 text-electric-500 dark:text-electric-400" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.education.certTitle}
                </h3>
              </div>

              {data.certifications.length === 0 ? (
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed p-4 rounded-xl border border-dashed border-slate-300 dark:border-white/[0.12]">
                  {t.education.certEmpty}
                </p>
              ) : (
                <ul className="space-y-3">
                  {data.certifications.map((cert, i) => (
                    <li
                      key={i}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07]"
                    >
                      <p className="font-semibold text-sm text-slate-900 dark:text-white">
                        {cert.title[lang]}
                      </p>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {cert.issuer} · {cert.year}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="glass-card rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Languages className="w-5 h-5 text-electric-500 dark:text-electric-400" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.education.langTitle}
                </h3>
              </div>

              <div className="space-y-3">
                {data.languages.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07]"
                  >
                    <span className="font-semibold text-sm text-slate-900 dark:text-white">
                      {item.name[lang]}
                    </span>
                    <span className="text-xs font-mono text-electric-600 dark:text-electric-400 text-right">
                      {item.level[lang]}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {t.education.langHint}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
