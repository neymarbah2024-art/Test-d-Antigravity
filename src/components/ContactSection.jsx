import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Mail,
  MessageCircle,
  Send,
  QrCode,
  Linkedin,
  Github,
  Twitter,
  ExternalLink,
  CheckCircle2,
  X,
} from 'lucide-react';

export default function ContactSection({ data, lang, t }) {
  const { identity, socialLinks } = data;
  const [shareUrl, setShareUrl] = useState('https://boubacar-bah.vercel.app');
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | mailto

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location?.href) {
      setShareUrl(window.location.href.split('#')[0]);
    }
  }, []);

  const socialIcons = {
    linkedin: Linkedin,
    github: Github,
    twitter: Twitter,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    if (identity.web3formsAccessKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: identity.web3formsAccessKey,
            name: formState.name,
            email: formState.email,
            subject: formState.subject || `CV Contact — ${formState.name}`,
            message: formState.message,
          }),
        });
        const json = await res.json();
        if (json.success) {
          setStatus('success');
          setFormState({ name: '', email: '', subject: '', message: '' });
          return;
        }
      } catch {
        // Fallback to mailto below
      }
    }

    const subject = encodeURIComponent(
      formState.subject || `Contact depuis le CV — ${formState.name}`
    );
    const body = encodeURIComponent(
      `Nom : ${formState.name}\nEmail : ${formState.email}\n\nMessage :\n${formState.message}`
    );
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
    setStatus('mailto');
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-electric-600 dark:text-electric-400 mb-2">
            <Mail className="w-3.5 h-3.5" />
            05 // Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.contact.heading}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.contact.subheading}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact + Socials + QR Code */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Channels */}
            <div className="glass-card rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.contact.directTitle}
              </h3>

              <a
                href={`https://wa.me/${identity.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/15 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {t.contact.whatsappLabel}
                    </p>
                    <p className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
                      {identity.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-emerald-600 dark:text-emerald-400 opacity-70 group-hover:opacity-100" />
              </a>

              <a
                href={`mailto:${identity.email}`}
                className="flex items-center justify-between p-4 rounded-xl bg-electric-500/10 border border-electric-500/25 hover:bg-electric-500/15 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-electric-600 dark:text-electric-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {t.contact.emailLabel}
                    </p>
                    <p className="text-xs font-mono text-electric-700 dark:text-electric-300 truncate">
                      {identity.email}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-electric-600 dark:text-electric-400 opacity-70 group-hover:opacity-100 shrink-0" />
              </a>
            </div>

            {/* Social Links */}
            <div className="glass-card rounded-2xl p-6 space-y-3 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {t.contact.socialTitle}
              </h3>
              <div className="space-y-2.5">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.id] || ExternalLink;
                  if (social.url) {
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] hover:border-electric-500/40 transition-colors"
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                          <Icon className="w-4 h-4 text-electric-500 dark:text-electric-400" />
                          {social.name}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    );
                  }
                  return (
                    <div
                      key={social.id}
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50/50 dark:bg-white/[0.02] border border-dashed border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-mono">
                        <Icon className="w-4 h-4 opacity-60" />
                        {social.placeholder[lang]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* QR Code Share Card */}
            <div className="glass-card rounded-2xl p-6 flex items-center gap-5 shadow-sm">
              <div className="p-2.5 bg-white rounded-xl border border-slate-200 shrink-0">
                <QRCodeSVG value={shareUrl} size={76} level="M" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-electric-500 dark:text-electric-400" />
                  {t.contact.qrTitle}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t.contact.qrSubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(true)}
                  className="text-xs font-mono font-semibold text-electric-600 dark:text-electric-400 hover:underline"
                >
                  {t.contact.qrDownload} →
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.contact.formTitle}
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="sr-only"
                >
                  {t.contact.namePlaceholder}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder={t.contact.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-obsidian/70 border border-slate-200 dark:border-white/[0.1] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="sr-only"
                >
                  {t.contact.emailPlaceholder}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-obsidian/70 border border-slate-200 dark:border-white/[0.1] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="sr-only"
              >
                {t.contact.subjectPlaceholder}
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={formState.subject}
                onChange={(e) =>
                  setFormState({ ...formState, subject: e.target.value })
                }
                placeholder={t.contact.subjectPlaceholder}
                className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-obsidian/70 border border-slate-200 dark:border-white/[0.1] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="sr-only"
              >
                {t.contact.messagePlaceholder}
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                placeholder={t.contact.messagePlaceholder}
                className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-obsidian/70 border border-slate-200 dark:border-white/[0.1] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-electric-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-electric-600 hover:bg-electric-500 disabled:opacity-60 text-white shadow-glow transition-all"
            >
              <Send className="w-4 h-4" />
              <span>
                {status === 'sending' ? t.contact.sending : t.contact.sendButton}
              </span>
            </button>

            {status === 'success' && (
              <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {t.contact.sentSuccess}
              </p>
            )}

            {status === 'mailto' && (
              <p className="flex items-center gap-2 text-xs font-mono text-electric-600 dark:text-electric-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {t.contact.mailtoNotice}
              </p>
            )}
          </motion.form>
        </div>
      </div>

      {/* QR Code Modal */}
      {qrModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-surface border border-slate-200 dark:border-white/10 rounded-3xl p-8 max-w-sm w-full text-center space-y-5 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              {identity.fullName}
            </h4>
            <div className="inline-block p-4 bg-white rounded-2xl border border-slate-200">
              <QRCodeSVG value={shareUrl} size={200} level="H" />
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 break-all">
              {shareUrl}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
