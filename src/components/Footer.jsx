import React from 'react';
import MonogramLogo from './MonogramLogo';

export default function Footer({ data, lang, t }) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-200/80 dark:border-white/[0.07] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-3">
          <MonogramLogo size={28} className="rounded-lg" />
          <span>
            <strong className="text-slate-800 dark:text-slate-200">
              {data.identity.fullName}
            </strong>{' '}
            — {data.identity.location[lang]}
          </span>
        </div>

        <p className="font-mono text-center sm:text-right">
          © {year} {data.identity.fullName} · {t.footer.builtWith} · {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
