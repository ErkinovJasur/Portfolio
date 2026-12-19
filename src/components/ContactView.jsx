import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/content';

const ease = [0.22, 1, 0.36, 1];
const empty = { name: '', email: '', message: '' };

export default function ContactView({ onRequest }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (key) => (e) => {
    setForm((v) => ({ ...v, [key]: e.target.value }));
    setErrors((v) => ({ ...v, [key]: undefined }));
    setSent(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = t('contact.errors.name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t('contact.errors.email');
    if (form.message.trim().length < 10) next.message = t('contact.errors.message');
    setErrors(next);
    if (Object.keys(next).length) return;
    const text = `Yangi xabar (portfolio)\n\nIsm: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nXabar:\n${form.message.trim()}`;
    window.open(`https://t.me/timurovccc?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
    setForm(empty);
  };

  const contacts = [
    { icon: Mail, label: t('contact.email'), value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: t('contact.phone'), value: profile.phone, href: profile.phoneHref },
    { icon: Send, label: t('contact.telegram'), value: profile.telegram, href: profile.telegramUrl },
    { icon: MapPin, label: t('contact.location'), value: profile.location, href: null },
  ];

  return (
    <section id="contact" className="section-pad border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-alt)_78%,transparent)] backdrop-blur-[2px]">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">{t('contact.label')}</span>
            <h2 className="section-title">
              {t('contact.title_part1')} <span className="text-[var(--muted)]">{t('contact.title_part2')}</span>
            </h2>
            <p className="section-desc">{t('contact.subtitle')}</p>

            <div className="mt-8 space-y-3">
              {contacts.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--bg-alt)_78%,transparent)] backdrop-blur-[2px] text-[var(--ink)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--dim)]">{item.label}</p>
                      <p className="mt-1 truncate text-[14px] font-semibold text-[var(--ink)]">{item.value}</p>
                    </div>
                  </>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="card-flat flex items-center gap-4 p-4 transition-colors hover:border-[var(--line-strong)]">
                    {inner}
                  </a>
                ) : (
                  <div key={item.label} className="card-flat flex items-center gap-4 p-4">{inner}</div>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="font-display text-[18px] font-bold tracking-[-0.02em] text-[var(--ink)]">{t('order.menu_hint')}</p>
              <p className="mt-2 text-[13px] leading-[1.75] text-[var(--muted)]">{t('order.subtitle')}</p>
              <button type="button" onClick={onRequest} className="btn-secondary mt-4">
                {t('order.cta')}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="lg:col-span-7"
          >
            <form onSubmit={submit} className="card p-6 sm:p-8" noValidate>
              <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dim)]">{t('contact.form_title')}</p>
                  <h3 className="mt-2 font-display text-[24px] font-bold tracking-[-0.03em] text-[var(--ink)]">Telegram orqali tez aloqa</h3>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('contact.form_name')}</span>
                  <input className={`field ${errors.name ? 'field-error' : ''}`} placeholder={t('contact.form_name_placeholder')} value={form.name} onChange={onChange('name')} />
                  {errors.name && <p className="mt-2 text-[12px] text-[var(--danger)]">{errors.name}</p>}
                </label>
                <label className="block">
                  <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('contact.form_email')}</span>
                  <input type="email" className={`field ${errors.email ? 'field-error' : ''}`} placeholder={t('contact.form_email_placeholder')} value={form.email} onChange={onChange('email')} />
                  {errors.email && <p className="mt-2 text-[12px] text-[var(--danger)]">{errors.email}</p>}
                </label>
              </div>

              <label className="mt-4 block">
                <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('contact.form_message')}</span>
                <textarea rows={6} className={`field min-h-[160px] resize-y ${errors.message ? 'field-error' : ''}`} placeholder={t('contact.form_message_placeholder')} value={form.message} onChange={onChange('message')} />
                {errors.message && <p className="mt-2 text-[12px] text-[var(--danger)]">{errors.message}</p>}
              </label>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                <p className="text-[13px] text-[var(--muted)]">
                  {sent ? <span className="font-semibold text-emerald-600">{t('contact.form_success')}</span> : t('common.available')}
                </p>
                <button type="submit" className="btn-primary">
                  {t('contact.form_submit')}
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
