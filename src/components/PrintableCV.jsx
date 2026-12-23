import React from 'react';

export default function PrintableCV({ data, lang, t }) {
  const { identity, about, skills, projects, education, languages } = data;

  return (
    <div
      id="printable-cv"
      className="hidden print:block text-slate-900 bg-white max-w-[210mm] mx-auto font-sans text-[11pt] leading-snug"
    >
      {/* Header */}
      <header className="border-b-2 border-slate-900 pb-4 mb-5 flex justify-between items-start gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {identity.fullName}
          </h1>
          <p className="text-sm font-semibold text-sky-700 mt-0.5">
            {identity.title[lang]}
          </p>
          <p className="text-xs text-slate-600 mt-1.5 max-w-xl">
            {identity.tagline[lang]}
          </p>
        </div>
        <div className="text-right text-xs text-slate-700 space-y-1 shrink-0 font-mono">
          <p>{identity.location[lang]}</p>
          <p>{identity.phoneDisplay}</p>
          <p>{identity.email}</p>
        </div>
      </header>

      {/* About */}
      <section className="mb-5 print-break-avoid">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 border-b border-slate-200 pb-1 mb-2">
          {about[lang].heading}
        </h2>
        <div className="space-y-1.5 text-xs text-slate-700">
          {about[lang].story.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-5 print-break-avoid">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 border-b border-slate-200 pb-1 mb-2">
          {t.skills.heading}
        </h2>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div>
            <p className="font-bold text-slate-900 mb-1">
              {t.skills.categories.mastered.title}
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-0.5">
              {skills.mastered[lang].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-slate-900 mb-1">
              {t.skills.categories.practicing.title}
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-0.5">
              {skills.practicing[lang].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-slate-900 mb-1">
              {t.skills.categories.learning.title}
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-0.5">
              {skills.learning[lang].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-2.5 text-xs text-slate-700">
          <strong className="text-slate-900">{t.skills.softSkillsTitle} :</strong>{' '}
          {skills.softSkills[lang].join(' · ')}
        </p>
      </section>

      {/* Projects */}
      <section className="mb-5 print-break-avoid">
        <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 border-b border-slate-200 pb-1 mb-2">
          {t.projects.heading}
        </h2>
        <div className="space-y-2.5">
          {projects.map((proj) => (
            <div key={proj.id} className="text-xs">
              <div className="flex justify-between items-baseline">
                <strong className="text-slate-900">{proj.title[lang]}</strong>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {t.projects.statusLabels[proj.status]}
                </span>
              </div>
              <p className="text-slate-700 mt-0.5">{proj.description[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Languages */}
      <section className="grid grid-cols-2 gap-6 print-break-avoid">
        <div>
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 border-b border-slate-200 pb-1 mb-2">
            {t.education.eduTitle}
          </h2>
          <div className="space-y-2 text-xs">
            {education.map((edu) => (
              <div key={edu.id}>
                <p className="font-bold text-slate-900">
                  {edu.title[lang]} ({edu.status[lang]})
                </p>
                <p className="text-slate-600">{edu.institution[lang]}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 border-b border-slate-200 pb-1 mb-2">
            {t.education.langTitle}
          </h2>
          <ul className="space-y-1 text-xs text-slate-700">
            {languages.map((l, idx) => (
              <li key={idx}>
                <strong className="text-slate-900">{l.name[lang]}</strong> —{' '}
                {l.level[lang]}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
