import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/themeStore';
import { useTranslation } from 'react-i18next';
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { navItems, profile, socials } from '../data/content';
import { SocialGlyph } from './SocialGlyphs';

export function Starfield() {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let stars = [];
    let shooting = [];
    let last = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(220, Math.floor((width * height) / 5200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.2,
        a: Math.random() * 0.6 + 0.2,
        tw: Math.random() * 0.02 + 0.004,
        dir: Math.random() > 0.5 ? 1 : -1,
        vx: (Math.random() - 0.5) * 0.12,
        vy: Math.random() * 0.08 + 0.02,
      }));
    };

    const spawnShoot = () => {
      if (shooting.length > 1) return;
      shooting.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.35,
        len: Math.random() * 120 + 80,
        speed: Math.random() * 6 + 7,
        life: 0,
        max: Math.random() * 50 + 40,
      });
    };

    const draw = (t) => {
      raf = window.requestAnimationFrame(draw);
      const dt = Math.min(32, t - last || 16);
      last = t;
      ctx.clearRect(0, 0, width, height);

      const g = ctx.createRadialGradient(width * 0.75, height * 0.15, 0, width * 0.75, height * 0.15, width * 0.45);
      if (isDark) {
        g.addColorStop(0, 'rgba(120,150,255,0.10)');
        g.addColorStop(1, 'rgba(120,150,255,0)');
      } else {
        g.addColorStop(0, 'rgba(80,120,255,0.08)');
        g.addColorStop(1, 'rgba(80,120,255,0)');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        s.y += s.vy * (dt * 0.06);
        s.x += s.vx * (dt * 0.06);
        s.a += s.tw * s.dir * (dt * 0.06);
        if (s.a > 0.9 || s.a < 0.15) s.dir *= -1;
        if (s.y > height + 4) { s.y = -4; s.x = Math.random() * width; }
        if (s.x > width + 4) s.x = -4;
        if (s.x < -4) s.x = width + 4;
        ctx.beginPath();
        ctx.fillStyle = isDark
          ? `rgba(220, 232, 255, ${s.a})`
          : `rgba(70, 90, 140, ${s.a * 0.45})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (Math.random() < 0.008) spawnShoot();
      shooting = shooting.filter((sh) => sh.life < sh.max);
      for (const sh of shooting) {
        sh.x += sh.speed * (dt * 0.06) * 1.4;
        sh.y += sh.speed * (dt * 0.06) * 0.55;
        sh.life += dt * 0.06;
        const alpha = isDark ? Math.max(0, 1 - sh.life / sh.max) * 0.7 : Math.max(0, 1 - sh.life / sh.max) * 0.35;
        const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * 0.4);
        grad.addColorStop(0, `rgba(180,210,255,${alpha})`);
        grad.addColorStop(1, 'rgba(180,210,255,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.4);
        ctx.stroke();
      }
    };

    resize();
    raf = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(88,120,255,0.16), transparent 70%), radial-gradient(ellipse 50% 40% at 80% 60%, rgba(140,90,255,0.08), transparent 70%)'
            : 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(88,120,255,0.08), transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(20,20,40,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,40,0.03) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 30%, transparent 100%)',
        }}
      />
    </div>
  );
}

export default function Footer({ onNavigate, onRequest }) {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-alt)_78%,transparent)] backdrop-blur-[2px]">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ink)] font-display text-[13px] font-bold text-[var(--bg)]">
                {profile.initials}
              </span>
              <div>
                <p className="font-display text-[16px] font-bold text-[var(--ink)]">{profile.name}</p>
                <p className="text-[12px] text-[var(--muted)]">{profile.role}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.9] text-[var(--muted)]">{t('footer.tagline')}</p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => (
                <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="icon-btn">
                  <SocialGlyph id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dim)]">{t('footer.quick_links')}</p>
            <ul className="mt-4 space-y-3">
              {navItems.map((id, index) => (
                <li key={id}>
                  <button type="button" onClick={() => onNavigate(id)} className="group inline-flex items-center gap-3 text-[14px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]">
                    <span className="font-mono text-[10px] text-[var(--dim)]">0{index + 1}</span>
                    {t(`nav.${id}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--dim)]">{t('footer.contact')}</p>
            <div className="mt-4 space-y-3 text-[14px]">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-[var(--muted)] transition-colors hover:text-[var(--ink)]">
                <Mail className="h-4 w-4 shrink-0" />
                <span className="break-all">{profile.email}</span>
              </a>
                            <p className="flex items-center gap-3 text-[var(--muted)]">
                <MapPin className="h-4 w-4 shrink-0" />
                {profile.location}
              </p>
            </div>
            <button type="button" onClick={onRequest} className="btn-primary mt-6">
              {t('order.cta')}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-[var(--dim)]">© {year} {profile.name}. {t('footer.rights')}</p>
          <div className="flex items-center gap-4">
            <p className="text-[12px] text-[var(--dim)]">{t('footer.built_with')}</p>
            <button type="button" onClick={() => onNavigate('home')} className="icon-btn" aria-label={t('common.back_to_top')}>
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
