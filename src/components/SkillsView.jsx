import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { coreSkills, skillGroups } from '../data/content';

const ease = [0.22, 1, 0.36, 1];

export default function SkillsView() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="section-pad border-t border-[var(--line)]">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-4"
          >
            <span className="eyebrow">{t('skills.label')}</span>
            <h2 className="section-title">
              {t('skills.title_part1')} <span className="text-[var(--muted)]">{t('skills.title_part2')}</span>
            </h2>
            <p className="section-desc">{t('skills.subtitle')}</p>

            <div className="card-soft mt-8 p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dim)]">Currently focused</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['React 19', 'TypeScript (next)', 'UI Systems', 'Performance'].map((item) => (
                  <span key={item} className="tag tag-accent">{item}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.05, ease }}
              className="card p-6 sm:p-8"
            >
              <div className="flex items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dim)]">{t('skills.core_title')}</p>
                  <p className="mt-2 text-[14px] text-[var(--muted)]">{t('skills.core_desc')}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {coreSkills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between gap-4">
                      <span className="text-[14px] font-semibold text-[var(--ink)]">{skill.name}</span>
                      <span className="font-mono text-[11px] text-[var(--dim)]">{skill.level}%</span>
                    </div>
                    <div className="h-[6px] overflow-hidden rounded-full bg-[var(--bg-alt)]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: index * 0.04, ease }}
                        className="h-full rounded-full bg-[var(--ink)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group, index) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease }}
                  className="card-flat p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-[var(--ink)]">{t(`skills.groups.${group.id}`)}</h3>
                    <span className="font-mono text-[11px] text-[var(--dim)]">{String(group.items.length).padStart(2, '0')}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="tag">{item}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
