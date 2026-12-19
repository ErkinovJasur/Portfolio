import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Layout, MapPin, Sparkles } from 'lucide-react';
import { profile, values } from '../data/content';

const ease = [0.22, 1, 0.36, 1];
const icons = { clean: Code2, responsive: Layout, performance: Sparkles };

export default function AboutView() {
  const { t } = useTranslation();
  const focus = t('about.focus', { returnObjects: true }) || [];

  return (
    <section id="about" className="section-pad border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-alt)_78%,transparent)] backdrop-blur-[2px]">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">{t('about.label')}</span>
            <h2 className="section-title">
              {t('about.title_part1')} <span className="text-[var(--muted)]">{t('about.title_part2')}</span>
            </h2>
            <p className="section-desc">{t('about.who_desc')}</p>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--ink)] font-display text-lg font-bold text-[var(--bg)]">
                {profile.initials}
              </div>
              <div>
                <p className="font-display text-[16px] font-bold text-[var(--ink)]">{profile.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-[var(--muted)]">
                  <MapPin className="h-3.5 w-3.5" />
                  {profile.location}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="lg:col-span-7"
          >
            <div className="card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dim)]">{t('about.who_title')}</p>
                  <h3 className="mt-2 font-display text-[22px] font-bold tracking-[-0.03em] text-[var(--ink)]">{profile.role}</h3>
                </div>
                <span className="hidden rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-[11px] font-bold text-[var(--accent-ink)] sm:inline-flex">
                  {t('common.open_to_work')}
                </span>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]">{t('about.focus_label')}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {focus.map((item) => (
                      <span key={item} className="tag">{item}</span>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Education', value: 'Mars IT School' },
                    { label: 'Main stack', value: 'React, JavaScript, Tailwind' },
                    { label: 'Languages', value: "O'zbek, English, Русский" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-dashed border-[var(--line)] pb-3 last:border-0 last:pb-0">
                      <span className="text-[13px] text-[var(--muted)]">{row.label}</span>
                      <span className="text-right text-[13px] font-semibold text-[var(--ink)]">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--line)] pt-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--dim)]">{t('about.values_title')}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {values.map((item) => {
                    const Icon = icons[item.id] || Sparkles;
                    return (
                      <div key={item.id} className="rounded-2xl bg-[color-mix(in_srgb,var(--bg-alt)_78%,transparent)] backdrop-blur-[2px] p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h4 className="mt-4 font-display text-[15px] font-bold tracking-[-0.02em] text-[var(--ink)]">{t(`about.values.${item.id}`)}</h4>
                        <p className="mt-2 text-[12px] leading-[1.75] text-[var(--muted)]">{t(`about.values.${item.id}_desc`)}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)]">
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
