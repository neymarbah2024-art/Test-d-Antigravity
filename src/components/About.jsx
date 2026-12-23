import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Rocket } from 'lucide-react';

export default function About({ data, lang }) {
  const about = data.about[lang];

  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-electric-600 dark:text-electric-400 mb-2">
            <Compass className="w-3.5 h-3.5" />
            01 // {about.timelineTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {about.heading}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
            {about.subheading}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm"
          >
            {about.story.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 shadow-sm"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Rocket className="w-4 h-4 text-electric-500 dark:text-electric-400" />
              {about.timelineTitle}
            </h3>

            <div className="relative pl-6 border-l border-slate-200 dark:border-white/[0.1] space-y-7">
              {about.timeline.map((step, index) => (
                <div key={index} className="relative">
                  <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-electric-500 ring-4 ring-white dark:ring-surface" />
                  <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-electric-600 dark:text-electric-400 mb-1">
                    {step.period}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
