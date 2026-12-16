import { useEffect, useMemo, useState } from 'react';
import { getPortfolio } from './data/portfolio';
import type { Locale } from './types/portfolio';
import { NavBar } from './components/NavBar';
import { Hero } from './components/Hero';
import { InfrastructureBackdrop } from './components/InfrastructureBackdrop';
import { About } from './components/About';
import { ProductionToolbox } from './components/ProductionToolbox';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { OpsLab } from './components/lab/OpsLab';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Manifesto } from './components/Manifesto';
import { readStorage, writeStorage } from './lib/storage';

// Section ids follow the navigation order defined in the content data.
const navIds = getPortfolio('en').navigation.map((item) => item.id);

const readLanguage = (): Locale => (readStorage('language') === 'fr' ? 'fr' : 'en');
const readDarkMode = (): boolean => readStorage('theme') !== 'light';

export default function App() {
  const [dark, setDark] = useState(readDarkMode);
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Locale>(readLanguage);
  const portfolio = useMemo(() => getPortfolio(language), [language]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    writeStorage('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${portfolio.identity.name} | ${portfolio.identity.title} | VMware Certified Professional`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', portfolio.identity.description);
  }, [language, portfolio]);

  // Scroll reveals: elements marked data-reveal fade/blur in the first time they enter the viewport.
  // Only elements observed here are hidden first, so anything mounted later (dialogs) stays visible.
  useEffect(() => {
    if (reducedMotion || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute('data-reveal', 'done');
        observer.unobserve(entry.target);
      }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    document.querySelectorAll('[data-reveal=""], [data-reveal="pending"]').forEach((element) => {
      element.setAttribute('data-reveal', 'pending');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [reducedMotion]);

  const toggleLanguage = () => {
    setLanguage((current) => {
      const next = current === 'en' ? 'fr' : 'en';
      writeStorage('language', next);
      return next;
    });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="app-shell relative min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
      <a href="#main-content" className="skip-link">{portfolio.labels.skipToContent}</a>
      <div aria-hidden="true" className="scroll-progress" />
      <InfrastructureBackdrop />
      <NavBar
        portfolio={portfolio}
        navIds={navIds}
        onNavClick={scrollTo}
        language={language}
        toggleLanguage={toggleLanguage}
        dark={dark}
        toggleTheme={() => setDark((current) => !current)}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main id="main-content">
        <Hero
          portfolio={portfolio}
          language={language}
          onProjectsClick={() => scrollTo('projects')}
          onContactClick={() => scrollTo('contact')}
          onLabClick={() => scrollTo('lab')}
        />

        <About portfolio={portfolio} />
        <Experience experiences={portfolio.experiences} labels={portfolio.labels} />
        <ProductionToolbox portfolio={portfolio} />
        <Projects projects={portfolio.projects} labels={portfolio.labels} />
        <OpsLab portfolio={portfolio} language={language} onContactClick={() => scrollTo('contact')} />
        <Certifications certifications={portfolio.certifications} labels={portfolio.labels} />
        <Education education={portfolio.education} heading={portfolio.labels.education} />
        <Manifesto labels={portfolio.labels} />
        <Contact portfolio={portfolio} />
      </main>
      <Footer portfolio={portfolio} />
    </div>
  );
}
