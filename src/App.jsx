import { useCallback, useEffect, useState } from 'react';
import { navItems } from './data/content';
import Header from './components/TopHud';
import HeroView from './components/HeroView';
import AboutView from './components/AboutView';
import SkillsView from './components/SkillsView';
import ProjectsView from './components/ProjectsView';
import JourneyView from './components/JourneyView';
import ContactView from './components/ContactView';
import RequestSheet from './components/RequestSheet';
import Footer, { Starfield } from './components/CosmicBackground';
import Snowfall from './components/Snowfall';

export default function App() {
  const [active, setActive] = useState(0);
  const [requestOpen, setRequestOpen] = useState(false);

  const navigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  }, []);

  useEffect(() => {
    const sections = navItems.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(navItems.indexOf(visible.target.id));
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!navItems.includes(hash)) return;
    const id = requestAnimationFrame(() => navigate(hash));
    return () => cancelAnimationFrame(id);
  }, [navigate]);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Starfield />
      <Snowfall />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-sm focus:shadow-lg"
      >
        Skip to content
      </a>
      <div className="relative z-10">
        <Header active={active} onNavigate={navigate} onRequest={() => setRequestOpen(true)} />
        <main id="main">
          <HeroView onNavigate={navigate} onRequest={() => setRequestOpen(true)} />
          <AboutView />
          <SkillsView />
          <ProjectsView />
          <JourneyView />
          <ContactView onRequest={() => setRequestOpen(true)} />
        </main>
        <Footer onNavigate={navigate} onRequest={() => setRequestOpen(true)} />
      </div>
      <RequestSheet open={requestOpen} onClose={() => setRequestOpen(false)} />
    </div>
  );
}
