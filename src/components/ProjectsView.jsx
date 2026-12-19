import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { projects, projectFilters } from '../data/content';

const ease = [0.22, 1, 0.36, 1];

export default function ProjectsView() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-pad border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-alt)_78%,transparent)] backdrop-blur-[2px]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease }}
          >
            <span className="eyebrow">{t('projects.label')}</span>
            <h2 className="section-title">
              {t('projects.title_part1')} <span className="text-[var(--muted)]">{t('projects.title_part2')}</span>
            </h2>
            <p className="section-desc">{t('projects.subtitle')}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
            className="flex flex-wrap gap-2"
          >
            {projectFilters.map((item) => {
              const active = filter === item.id;
              const count = item.id === 'all' ? projects.length : projects.filter((p) => p.category === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className="rounded-full border px-4 py-2 text-[13px] font-semibold transition-all"
                  style={{
                    background: active ? 'var(--ink)' : 'var(--surface)',
                    color: active ? 'var(--bg)' : 'var(--muted)',
                    borderColor: active ? 'var(--ink)' : 'var(--line)',
                  }}
                >
                  {t(`projects.filters.${item.id}`)}
                  <span className="ml-2 font-mono text-[10px] opacity-70">{count}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => {
              const item = t(`projects.items.${project.id}`, { returnObjects: true });
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.45, delay: index * 0.04, ease }}
                  className="project-card group flex h-full flex-col"
                >
                  <div className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg)]">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={project.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full bg-[var(--surface)]/92 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ink)] shadow-sm backdrop-blur">
                        {t(`projects.types.${project.category}`)}
                      </span>
                    </div>
                    <div className="absolute right-4 top-4 rounded-full bg-[var(--surface)]/92 px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--muted)] backdrop-blur">
                      0{index + 1}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[24px] font-bold tracking-[-0.03em] text-[var(--ink)]">{item.title}</h3>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="icon-btn !h-10 !w-10 shrink-0" aria-label={item.title}>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.8] text-[var(--muted)]">{item.desc}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-[var(--line)] pt-5">
                      {project.liveUrl ? (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2.5 !text-[13px]">
                          {t('projects.live_demo')}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : null}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                      >
                        <Code2 className="h-4 w-4" />
                        {t('projects.source_code')}
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
