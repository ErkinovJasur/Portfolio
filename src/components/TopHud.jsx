import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { navItems, profile } from '../data/content';
import { useTheme } from '../contexts/themeStore';

const langs = [
  { id: 'uz', label: "O'z" },
  { id: 'en', label: 'En' },
  { id: 'ru', label: 'Ru' },
];

export default function Header({ active, onNavigate, onRequest }) {
  const { t, i18n } = useTranslation();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled || open ? 'color-mix(in srgb, var(--bg) 88%, transparent)' : 'transparent',
        backdropFilter: scrolled || open ? 'blur(14px) saturate(120%)' : 'none',
        borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      }}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <button type="button" onClick={() => go('home')} className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] font-display text-[13px] font-bold text-[var(--bg)] transition-transform duration-300 group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="hidden text-left sm:block">
            <span className="block font-display text-[15px] font-bold leading-none tracking-[-0.02em] text-[var(--ink)]">{profile.name}</span>
            <span className="mt-1 block text-[11px] text-[var(--muted)]">{profile.role}</span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 lg:flex" aria-label={t('common.menu')}>
          {navItems.map((id, index) => (
            <button
              key={id}
              type="button"
              data-active={active === index}
              className="nav-link"
              onClick={() => go(id)}
            >
              {t(`nav.${id}`)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 sm:flex">
            {langs.map((lang) => {
              const current = i18n.language === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => i18n.changeLanguage(lang.id)}
                  className="rounded-full px-2.5 py-1.5 text-[11px] font-bold transition-all"
                  style={{
                    background: current ? 'var(--ink)' : 'transparent',
                    color: current ? 'var(--bg)' : 'var(--muted)',
                  }}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>

          <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={t('common.theme')}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button type="button" onClick={onRequest} className="btn-primary !hidden !px-4 !py-2.5 md:!inline-flex">
            {t('order.cta_short')}
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button type="button" onClick={() => setOpen((v) => !v)} className="icon-btn lg:hidden" aria-label={t('common.menu')} aria-expanded={open}>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--line)] bg-[var(--bg)] lg:hidden"
          >
            <div className="shell py-5">
              <div className="flex items-center gap-2 pb-4 sm:hidden">
                {langs.map((lang) => {
                  const current = i18n.language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => i18n.changeLanguage(lang.id)}
                      className="rounded-full border px-3 py-2 text-[12px] font-bold"
                      style={{
                        background: current ? 'var(--ink)' : 'var(--surface)',
                        color: current ? 'var(--bg)' : 'var(--muted)',
                        borderColor: current ? 'var(--ink)' : 'var(--line)',
                      }}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>
              <nav className="flex flex-col">
                {navItems.map((id, index) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => go(id)}
                    className="flex items-center justify-between border-b border-[var(--line)] py-4 text-left"
                  >
                    <span className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink)]">{t(`nav.${id}`)}</span>
                    <span className="font-mono text-[11px] text-[var(--dim)]">0{index + 1}</span>
                  </button>
                ))}
              </nav>
              <button type="button" onClick={() => { setOpen(false); onRequest(); }} className="btn-primary mt-5 w-full">
                {t('order.cta')}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
