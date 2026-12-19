import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { navItems } from '../data/content';
import { EASE } from '../data/motion';

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, gap = 0.08, delay = 0, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ViewShell({ id, children, className = '' }) {
  const { t } = useTranslation();
  const index = navItems.indexOf(id);

  return (
    <section id={id} className={`slide px-3 sm:px-6 lg:px-10 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.04 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="neon-panel relative mx-auto w-full max-w-[1240px] rounded-[26px] px-5 py-9 sm:px-9 sm:py-11"
      >
        <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 rounded-tl-lg border-l border-t border-[var(--neon-cyan)] opacity-70" />
        <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 rounded-tr-lg border-r border-t border-[var(--neon-pink)] opacity-70" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 rounded-bl-lg border-b border-l border-[var(--neon-blue)] opacity-70" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 rounded-br-lg border-b border-r border-[var(--neon-violet)] opacity-70" />

        <div className="absolute right-6 top-6 flex items-center gap-2">
          <span className="mono-label !text-[9px]">{t(`nav.${id}`)}</span>
          <span className="font-mono text-[10px] text-[var(--dim)]">// 0{index + 1}</span>
        </div>

        {children}
      </motion.div>
    </section>
  );
}

export function ViewHeading({ index, label, title, description }) {
  return (
    <div className="relative">
      <span
        className="pointer-events-none absolute -top-10 right-0 hidden select-none font-display text-[120px] font-bold leading-none sm:block"
        style={{ color: 'var(--neon-violet)', opacity: 0.07 }}
      >
        {index}
      </span>
      <Reveal className="flex items-center gap-3">
        <span className="h-1.5 w-1.5 rotate-45 bg-[var(--neon-cyan)] shadow-[0_0_12px_var(--neon-cyan)]" />
        <span className="mono-label">{label}</span>
        <span className="h-px w-12 bg-[var(--line-strong)]" />
        <span className="font-mono text-[9px] tracking-widest text-[var(--dim)]">{index} / 06</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 text-[clamp(2rem,4.8vw,3.8rem)] leading-[1.05] font-bold">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

export function NeonIcon({ children, className = '' }) {
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--line-strong)] text-[var(--accent-2)] ${className}`}
      style={{ background: 'var(--panel-soft)', boxShadow: 'inset 0 0 18px -8px var(--neon-cyan)' }}
    >
      {children}
    </span>
  );
}
