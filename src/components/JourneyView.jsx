import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Award, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { achievements, timeline } from '../data/content';

const ease = [0.22, 1, 0.36, 1];
const icons = { briefcase: BriefcaseBusiness, graduation: GraduationCap, book: GraduationCap };

export default function JourneyView() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="section-pad border-t border-[var(--line)]">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-4"
          >
            <span className="eyebrow">{t('experience.label')}</span>
            <h2 className="section-title">
              {t('experience.title_part1')} <span className="text-[var(--muted)]">{t('experience.title_part2')}</span>
            </h2>
            <p className="section-desc">{t('experience.subtitle')}</p>

            <div className="card mt-8 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--dim)]">{t('experience.certificates_title')}</p>
                  <p className="mt-1 font-display text-[16px] font-bold text-[var(--ink)]">{t('experience.certificate.name')}</p>
                </div>
              </div>
              <p className="mt-4 text-[13px] text-[var(--muted)]">{t('experience.certificate.org')}</p>
              <div className="mt-4 inline-flex rounded-full border border-[var(--line)] bg-[var(--bg-alt)] px-3 py-1.5 text-[11px] font-semibold text-[var(--muted)]">
                {t('experience.certificate.status')}
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-8">
            <div className="relative">
              <div className="absolute bottom-2 left-[19px] top-2 hidden w-px bg-[var(--line)] sm:block" />
              <div className="space-y-5">
                {timeline.map((item, index) => {
                  const Icon = icons[item.icon] || BriefcaseBusiness;
                  const detail = t(`experience.timeline.${item.id}`, { returnObjects: true });
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.6, delay: index * 0.06, ease }}
                      className="relative sm:pl-14"
                    >
                      <div className="card-flat relative p-6">
                        <div className="absolute left-[-52px] top-6 hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] sm:flex">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-alt)] text-[var(--ink)] sm:hidden">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="tag">{t(`experience.types.${item.type}`)}</span>
                                <span className="font-mono text-[11px] text-[var(--dim)]">{item.period}</span>
                              </div>
                              <h3 className="mt-3 font-display text-[22px] font-bold tracking-[-0.03em] text-[var(--ink)]">{detail.title}</h3>
                              <p className="mt-1 text-[14px] font-medium text-[var(--muted)]">{detail.org}</p>
                            </div>
                          </div>
                          <span className="hidden font-mono text-[11px] text-[var(--dim)] sm:inline">0{index + 1}</span>
                        </div>
                        <p className="mt-4 max-w-2xl text-[14px] leading-[1.85] text-[var(--muted)]">{detail.desc}</p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.04, ease }}
                  className="card-soft p-5"
                >
                  <p className="font-display text-[28px] font-bold tracking-[-0.03em] text-[var(--ink)]">{item.value}</p>
                  <p className="mt-2 text-[13px] font-semibold text-[var(--ink)]">{t(`experience.achievements.${item.id}.title`)}</p>
                  <p className="mt-1 text-[12px] leading-[1.7] text-[var(--muted)]">{t(`experience.achievements.${item.id}.desc`)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
