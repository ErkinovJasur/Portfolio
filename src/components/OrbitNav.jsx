import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  Code2,
  FolderGit2,
  Home,
  Mail,
  UserRound,
} from 'lucide-react';
import { navItems } from '../data/content';

const glyphs = [Home, UserRound, Code2, FolderGit2, BriefcaseBusiness, Mail];

export default function OrbitNav({ active, onNavigate }) {
  const { t } = useTranslation();

  return (
    <>
      <nav
        aria-label={t('common.menu')}
        className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:flex lg:flex-col lg:gap-5"
      >
        <span className="absolute bottom-3 left-[11px] top-3 w-px bg-[var(--line)]" />
        <motion.span
          className="absolute left-[10px] top-3 w-[3px] origin-top rounded-full"
          style={{ background: 'linear-gradient(var(--neon-cyan), var(--neon-violet), var(--neon-pink))', boxShadow: '0 0 14px var(--neon-violet)' }}
          animate={{ height: `${(active / (navItems.length - 1)) * 92}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 22 }}
        />
        {navItems.map((id, index) => {
          const current = active === index;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-label={t(`nav.${id}`)}
              aria-current={current ? 'step' : undefined}
              className="group relative flex h-6 items-center gap-4"
            >
              <motion.span
                animate={{ scale: current ? 1 : 0.7, opacity: current ? 1 : 0.65 }}
                className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border"
                style={{
                  borderColor: current ? 'var(--neon-cyan)' : 'var(--line-strong)',
                  background: current ? 'var(--bg-deep)' : 'transparent',
                  boxShadow: current ? '0 0 18px -3px var(--neon-cyan)' : 'none',
                }}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${current ? 'bg-[var(--neon-cyan)]' : 'bg-[var(--dim)]'}`} />
              </motion.span>
              <span
                className={`whitespace-nowrap font-mono text-[10px] tracking-[0.18em] uppercase transition-all ${current ? 'text-[var(--ink)]' : 'text-[var(--dim)] group-hover:text-[var(--muted)]'}`}
              >
                <span className="mr-2 text-[var(--neon-violet)]">0{index + 1}</span>
                {t(`nav.${id}`)}
              </span>
            </button>
          );
        })}
      </nav>

      <nav
        aria-label={t('common.menu')}
        className="neon-panel fixed bottom-3 left-1/2 z-40 flex w-[96vw] max-w-[460px] -translate-x-1/2 items-center justify-between gap-1 rounded-2xl px-2 py-2 lg:hidden"
      >
        {navItems.map((id, index) => {
          const Icon = glyphs[index] || Home;
          const current = active === index;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-label={t(`nav.${id}`)}
              aria-current={current ? 'step' : undefined}
              className={`relative flex h-10 flex-1 flex-col items-center justify-center gap-1 rounded-xl transition-colors ${current ? 'text-[var(--ink)]' : 'text-[var(--dim)]'}`}
              style={current ? { background: 'color-mix(in srgb, var(--neon-violet) 20%, transparent)', boxShadow: '0 0 20px -8px var(--neon-violet)' } : undefined}
            >
              {current && <span className="absolute top-0 h-px w-6 bg-[var(--neon-cyan)] shadow-[0_0_8px_var(--neon-cyan)]" />}
              <Icon className="h-4 w-4" />
              <span className="font-mono text-[8px]">0{index + 1}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
