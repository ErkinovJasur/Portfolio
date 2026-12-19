import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { profile, socials, stats } from '../data/content';
import { SocialGlyph } from './SocialGlyphs';

const ease = [0.22, 1, 0.36, 1];

export default function HeroView({ onNavigate, onRequest }) {
  const { t } = useTranslation();
  const [role, setRole] = useState(0);
  const roles = t('hero.roles', { returnObjects: true }) || [profile.role];

  useEffect(() => {
    const id = setInterval(() => setRole((v) => (v + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <section id="home" className="relative overflow-hidden pt-[112px] bg-transparent">
      <div className="shell">
        <div className="grid min-h-[calc(100svh-112px)] items-end gap-10 pb-10 lg:grid-cols-12 lg:pb-14">
          <div className="lg:col-span-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="flex flex-wrap items-center gap-3">
              <span className="eyebrow">{t('hero.badge')}</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {t('common.available')}
              </span>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.06, ease }} className="mt-8 text-[15px] font-medium text-[var(--muted)]">
              {t('hero.greeting')}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="mt-3 max-w-[980px] font-display text-[clamp(2.8rem,8.5vw,6.6rem)] font-bold leading-[0.92] tracking-[-0.055em] text-[var(--ink)]"
            >
              {t('hero.title_first')} {t('hero.title_last')}
              <span className="mt-3 block text-[clamp(1.15rem,2.8vw,2.2rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[var(--muted)]">
                {roles[role]}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease }}
              className="mt-7 max-w-[620px] text-[15px] leading-[1.9] text-[var(--muted)] sm:text-[16px]"
            >
              {t('hero.description')}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24, ease }} className="mt-9 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => onNavigate('projects')} className="btn-primary">
                {t('hero.view_projects')}
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={onRequest} className="btn-secondary">
                {t('order.cta')}
              </button>
              <button type="button" onClick={() => onNavigate('contact')} className="inline-flex items-center gap-2 px-2 py-2 text-[14px] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)]">
                {t('hero.contact_me')}
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }} className="mt-10 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                {socials.map((social) => (
                  <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="icon-btn">
                    <SocialGlyph id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <span className="hidden h-5 w-px bg-[var(--line)] sm:block" />
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--muted)]">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{profile.location}</span>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-[var(--ink)]"><Mail className="h-4 w-4" />{profile.email}</a>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }} className="lg:col-span-4">
            <div className="card overflow-hidden p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dim)]">Profile</p>
                  <p className="mt-4 font-display text-[28px] font-bold tracking-[-0.03em] text-[var(--ink)]">{profile.initials}</p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-alt)] px-4 py-3 text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--dim)]">{t('hero.based_in')}</p>
                  <p className="mt-1 text-[13px] font-semibold text-[var(--ink)]">Tashkent, UZ</p>
                </div>
              </div>

              <div className="mt-7 space-y-4 border-t border-[var(--line)] pt-5">
                <div className="flex items-center justify-between gap-4 text-[13px]">
                  <span className="text-[var(--muted)]">Role</span>
                  <span className="font-semibold text-[var(--ink)]">{profile.role}</span>
                </div>
                <div className="flex items-center justify-between gap-4 text-[13px]">
                  <span className="text-[var(--muted)]">Stack</span>
                  <span className="font-semibold text-[var(--ink)]">React / JS / Tailwind</span>
                </div>
                <div className="flex items-center justify-between gap-4 text-[13px]">
                  <span className="text-[var(--muted)]">Focus</span>
                  <span className="font-semibold text-[var(--ink)]">UI & Product</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {['Landing page', 'Portfolio', 'Web app', 'UI redesign'].map((item) => (
                  <div key={item} className="rounded-xl bg-[var(--bg-alt)] px-3 py-3 text-[12px] font-semibold text-[var(--muted)]">
                    {item}
                  </div>
                ))}
              </div>

              <button type="button" onClick={onRequest} className="btn-primary mt-6 w-full">
                {t('order.cta')}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-[var(--line)] py-7">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
            {stats.map((item) => (
              <div key={item.id} className="metric">
                <div className="metric-value">{item.value}{item.suffix}</div>
                <div className="metric-label">{t(`hero.stats.${item.id}`)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] py-5">
          <button type="button" onClick={() => onNavigate('about')} className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)]">
            <ArrowDown className="h-4 w-4" />
   
         {t('common.scroll')}
          </button>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--dim)]">Portfolio / 2026</p>
        </div>
      </div>
    </section>
  );
}
