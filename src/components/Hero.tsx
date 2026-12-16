import { lazy, Suspense, useCallback, useState } from 'react';
import { ArrowRight, Award, ChevronDown, Download, Gamepad2, Github, Linkedin } from 'lucide-react';
import type { LocalizedPortfolio, Locale } from '../types/portfolio';
import { TypingText } from './TypingText';
import { CountUp } from './CountUp';
import { InfrastructureTerminal } from './InfrastructureTerminal';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Three.js only loads on desktop, in its own chunk.
const ServerRack3D = lazy(() => import('./three/ServerRack3D'));

type HeroProps = {
  portfolio: LocalizedPortfolio;
  language: Locale;
  onProjectsClick: () => void;
  onContactClick: () => void;
  onLabClick: () => void;
};

const secondaryButton = 'flex min-h-11 items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 font-semibold text-slate-900 transition-colors hover:border-brand-400/60 dark:border-gray-700 dark:bg-gray-900 dark:text-slate-100';
const iconButton = 'flex h-11 w-11 items-center justify-center rounded-xl border border-gray-300 text-slate-700 transition-colors hover:border-brand-400/60 hover:text-brand-700 dark:border-gray-700 dark:text-slate-300 dark:hover:text-brand-400';

export function Hero({ portfolio, language, onProjectsClick, onContactClick, onLabClick }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const [webgl, setWebgl] = useState(true);
  const onUnsupported = useCallback(() => setWebgl(false), []);
  const terminal = <InfrastructureTerminal portfolio={portfolio} variant="desktop" />;
  const { identity, hero, labels, resumes } = portfolio;
  // Counted from the content itself, never typed in by hand.
  const stats = [
    { value: portfolio.experiences.length, label: labels.statCompanies },
    { value: new Set(portfolio.technologyDomains.flatMap((domain) => domain.technologies)).size, label: labels.statTools },
    { value: portfolio.certifications.length, label: labels.statCertifications },
  ];

  const labCta = (
    <button
      type="button"
      onClick={onLabClick}
      data-lab-cta
      className="group mt-3 flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-dashed border-brand-500/45 bg-brand-500/5 px-4 py-3 text-left font-mono text-sm text-brand-700 transition-colors hover:border-brand-500/80 hover:bg-brand-500/10 dark:text-brand-300"
    >
      <span className="flex items-center gap-2 font-semibold"><Gamepad2 aria-hidden="true" className="h-4 w-4" />{hero.actions.lab}</span>
      <span aria-hidden="true" className="hidden text-xs text-slate-500 transition-transform group-hover:translate-x-0.5 dark:text-slate-400 sm:inline">./ops-lab --play →</span>
    </button>
  );

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-screen scroll-mt-20 items-center overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div aria-hidden="true" className="hero-watermark"><span>PORTFOLIO</span></div>
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="animate-fade-in">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <img src={identity.portrait} alt={identity.name} width={56} height={56} className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-brand-500/30" />
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-sm font-medium text-brand-700 dark:text-brand-400">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-terminal-green" />
                {identity.availability}
              </span>
            </div>

            <h1 id="hero-title" className="mb-4 text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
              <span className="sr-only">{identity.name}</span>
              <span aria-hidden="true" className="hero-name">
                {identity.name.split(' ').map((word, index) => (
                  <span key={word} className="hero-name-line"><span style={{ ['--n' as string]: index }}>{word}</span></span>
                ))}
              </span>
            </h1>
            <p className="mb-2 text-xl font-semibold text-gray-800 dark:text-gray-100 sm:text-2xl">{identity.title}</p>
            <p className="mb-4 text-lg font-medium text-brand-700 dark:text-brand-300">{identity.headline}</p>
            <div className="mb-5 min-h-8 font-mono text-base text-gray-600 dark:text-gray-400">
              <span className="sr-only">{hero.disciplines.join(', ')}</span>
              <span aria-hidden="true"><TypingText key={language} texts={hero.disciplines} /></span>
            </div>
            <p className="mb-6 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">{identity.description}</p>

            <dl className="hero-stats mb-6">
              {stats.map((stat, index) => (
                <div key={stat.label} className="hero-stat" style={{ ['--n' as string]: index }}>
                  <dt>{stat.label}</dt>
                  <dd><CountUp value={stat.value} /></dd>
                </div>
              ))}
            </dl>

            <ul aria-label={labels.credentials} className="mb-3 flex flex-wrap gap-2">
              {hero.certificationBadges.map((badge) => (
                <li key={badge} className="inline-flex items-center gap-1.5 rounded-md border border-brand-500/40 bg-brand-500/10 px-2.5 py-1 text-xs font-semibold text-brand-800 dark:text-brand-200">
                  <Award aria-hidden="true" className="h-3.5 w-3.5" />{badge}
                </li>
              ))}
            </ul>
            <ul aria-label={labels.focusAreas} className="mb-7 flex flex-wrap gap-2">
              {hero.skillBadges.map((badge) => <li key={badge} className="technology-badge">{badge}</li>)}
            </ul>

            <div className="mb-8 md:hidden">
              <InfrastructureTerminal portfolio={portfolio} variant="mobile" />
              {labCta}
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={onProjectsClick} className="group flex min-h-11 items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 font-semibold text-white hover:bg-brand-800">
                {hero.actions.projects} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a href={resumes.en} target="_blank" rel="noopener noreferrer" className={secondaryButton}><Download aria-hidden="true" className="h-4 w-4" />{labels.resumeEn}</a>
              <a href={resumes.fr} target="_blank" rel="noopener noreferrer" className={secondaryButton}><Download aria-hidden="true" className="h-4 w-4" />{labels.resumeFr}</a>
              <button onClick={onContactClick} className={secondaryButton}>{hero.actions.contact}</button>
              <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconButton}><Linkedin aria-hidden="true" className="h-5 w-5" /></a>
              <a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconButton}><Github aria-hidden="true" className="h-5 w-5" /></a>
            </div>
          </div>

          <div className="hidden md:block">
            {webgl ? (
              <Suspense fallback={terminal}>
                <ServerRack3D
                  domains={portfolio.technologyDomains}
                  hint={labels.rackHint}
                  label={labels.rackLabel}
                  reducedMotion={reducedMotion}
                  onUnsupported={onUnsupported}
                />
              </Suspense>
            ) : terminal}
            {labCta}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <ChevronDown aria-hidden="true" className="h-7 w-7 animate-bounce text-gray-400" />
        </div>
      </div>
    </section>
  );
}
