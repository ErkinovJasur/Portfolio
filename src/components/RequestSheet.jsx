import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Send, X } from 'lucide-react';
import { profile } from '../data/content';

const ease = [0.22, 1, 0.36, 1];
const types = ['landing', 'portfolio', 'webapp', 'other'];
const empty = { name: '', contact: '', type: '', budget: '', message: '' };

export default function RequestSheet({ open, onClose }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [link, setLink] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const set = (k) => (e) => {
    setForm((v) => ({ ...v, [k]: e.target.value }));
    setErrors((v) => ({ ...v, [k]: undefined }));
  };

  const close = () => {
    onClose();
    setTimeout(() => { setForm(empty); setErrors({}); setSuccess(false); setLink(''); }, 250);
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = t('order.errors.name');
    if (form.contact.trim().length < 3) next.contact = t('order.errors.contact');
    if (!form.type) next.type = t('order.errors.type');
    if (form.message.trim().length < 10) next.message = t('order.errors.message');
    setErrors(next);
    if (Object.keys(next).length) return;
    const text = [
      `${t('order.badge')} — portfolio`,
      '',
      `${t('order.name')}: ${form.name.trim()}`,
      `${t('order.contact')}: ${form.contact.trim()}`,
      `${t('order.type')}: ${t(`order.types.${form.type}`)}`,
      `${t('order.budget')}: ${form.budget.trim() || '—'}`,
      '',
      `${t('order.message')}:`,
      form.message.trim(),
    ].join('\n');
    const url = `https://t.me/timurovccc?text=${encodeURIComponent(text)}`;
    setLink(url);
    setSuccess(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/45 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('order.title')}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease }}
            className="max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl sm:max-w-2xl sm:rounded-[28px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{t('order.badge')}</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-[-0.04em] text-[var(--ink)]">{t('order.title')}</h2>
                <p className="mt-3 max-w-lg text-[14px] leading-[1.8] text-[var(--muted)]">{t('order.subtitle')}</p>
              </div>
              <button type="button" onClick={close} className="icon-btn shrink-0" aria-label={t('order.close')}>
                <X className="h-4 w-4" />
              </button>
            </div>

            {!success ? (
              <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('order.name')}</span>
                    <input className={`field ${errors.name ? 'field-error' : ''}`} placeholder={t('order.name_placeholder')} value={form.name} onChange={set('name')} />
                    {errors.name && <p className="mt-2 text-[12px] text-[var(--danger)]">{errors.name}</p>}
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('order.contact')}</span>
                    <input className={`field ${errors.contact ? 'field-error' : ''}`} placeholder={t('order.contact_placeholder')} value={form.contact} onChange={set('contact')} />
                    {errors.contact && <p className="mt-2 text-[12px] text-[var(--danger)]">{errors.contact}</p>}
                  </label>
                </div>

                <div>
                  <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('order.type')}</span>
                  <div className="flex flex-wrap gap-2">
                    {types.map((type) => {
                      const active = form.type === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => { setForm((v) => ({ ...v, type })); setErrors((v) => ({ ...v, type: undefined })); }}
                          className="rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-all"
                          style={{
                            background: active ? 'var(--ink)' : 'var(--bg)',
                            color: active ? 'var(--bg)' : 'var(--muted)',
                            borderColor: active ? 'var(--ink)' : 'var(--line)',
                          }}
                        >
                          {t(`order.types.${type}`)}
                        </button>
                      );
                    })}
                  </div>
                  {errors.type && <p className="mt-2 text-[12px] text-[var(--danger)]">{errors.type}</p>}
                </div>

                <label className="block">
                  <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('order.budget')}</span>
                  <input className="field" placeholder={t('order.budget_placeholder')} value={form.budget} onChange={set('budget')} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[13px] font-semibold text-[var(--ink)]">{t('order.message')}</span>
                  <textarea rows={5} className={`field min-h-[140px] resize-y ${errors.message ? 'field-error' : ''}`} placeholder={t('order.message_placeholder')} value={form.message} onChange={set('message')} />
                  {errors.message && <p className="mt-2 text-[12px] text-[var(--danger)]">{errors.message}</p>}
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                  <p className="max-w-sm text-[12px] leading-[1.7] text-[var(--dim)]">{t('order.note')}</p>
                  <button type="submit" className="btn-primary">
                    {t('order.submit')}
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-[28px] font-bold tracking-[-0.03em] text-[var(--ink)]">{t('order.success_title')}</h3>
                <p className="mx-auto mt-3 max-w-md text-[14px] leading-[1.8] text-[var(--muted)]">{t('order.success_desc')}</p>
                <p className="mt-2 font-mono text-[12px] text-[var(--dim)]">{profile.telegram}</p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <a href={link} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    {t('order.open_telegram')}
                    <Send className="h-4 w-4" />
                  </a>
                  <button type="button" onClick={close} className="btn-secondary">{t('order.close')}</button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
