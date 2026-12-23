import React from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, Lightbulb, Wrench, Globe2, Target } from 'lucide-react';

export default function Projects({ data, lang, t }) {
  const statusStyles = {
    thinking: {
      icon: Lightbulb,
      classes:
        'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    },
    in_progress: {
      icon: Wrench,
      classes:
        'bg-electric-500/10 text-electric-700 dark:text-electric-300 border-electric-500/25',
    },
    published: {
      icon: Globe2,
      classes:
        'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    },
  };

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-electric-600 dark:text-electric-400 mb-2">
            <FolderKanban className="w-3.5 h-3.5" />
            03 // Portfolio &amp; SaaS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.projects.heading}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.projects.subheading}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {data.projects.map((project, idx) => {
            const statusConfig = statusStyles[project.status] || statusStyles.thinking;
            const StatusIcon = statusConfig.icon;
            const statusLabel = t.projects.statusLabels[project.status];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group glass-card rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-electric-500/40 hover:shadow-glow-sm transition-all duration-300"
              >
                <div>
                  {/* Header: Category + Honest Status Badge */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {project.category[lang]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border ${statusConfig.classes}`}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {statusLabel}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-electric-600 dark:group-hover:text-electric-400 transition-colors mb-3">
                    {project.title[lang]}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {project.description[lang]}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]">
                  {/* Impact */}
                  <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <Target className="w-3.5 h-3.5 text-electric-500 dark:text-electric-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-800 dark:text-slate-200">
                        {t.projects.impactLabel}
                      </strong>{' '}
                      {project.impact[lang]}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
