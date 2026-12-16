import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getTechnologyVisual } from '../data/technologyVisuals';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { LocalizedPortfolio } from '../types/portfolio';
import { Section } from './Section';
import { SectionHeader } from './ui/SectionHeader';
import { TechnologyLogo } from './ui/TechnologyLogo';

const canObserve = () => typeof window !== 'undefined' && 'IntersectionObserver' in window;

export function ProductionToolbox({ portfolio }: { portfolio: LocalizedPortfolio }) {
  const domains = portfolio.technologyDomains;
  const reducedMotion = useReducedMotion();
  const unitRefs = useRef<Array<HTMLLIElement | null>>([]);
  // Without scroll observation (SSR, reduced motion, old browsers) every unit starts open.
  const [open, setOpen] = useState<Set<string>>(() => (reducedMotion || !canObserve() ? new Set(domains.map((d) => d.id)) : new Set()));

  useEffect(() => {
    if (reducedMotion || !canObserve()) {
      setOpen(new Set(domains.map((d) => d.id)));
      return;
    }
    // A unit slides out once it crosses a band in the middle of the viewport (or is already above it)
    // and stays open, so expanding never pushes the unit being read back out of view.
    const observer = new IntersectionObserver(
      (entries) => {
        const hits = entries.filter((e) => e.isIntersecting || e.boundingClientRect.bottom < (e.rootBounds?.top ?? 0));
        if (!hits.length) return;
        setOpen((current) => new Set([...current, ...hits.map((e) => (e.target as HTMLElement).dataset.domainId!)]));
        hits.forEach((e) => observer.unobserve(e.target));
      },
      { rootMargin: '-35% 0px -40% 0px' },
    );
    unitRefs.current.forEach((unit) => unit && observer.observe(unit));
    return () => observer.disconnect();
  }, [domains, reducedMotion]);

  const toggle = (id: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <Section id="skills" className="bg-white/50 px-4 pb-24 pt-8 dark:bg-slate-900/35 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow={`03 / ${portfolio.labels.toolbox}`} title={portfolio.labels.toolbox} description={portfolio.labels.toolboxIntro} />

        <div className="server-rack mt-9">
          <div aria-hidden="true" className="server-rack-top">
            <span>RACK-01</span>
            <span>{domains.length}U · {domains.reduce((n, d) => n + d.technologies.length, 0)} tools</span>
          </div>
          <ol className="server-rack-units">
            {domains.map((domain, index) => {
              const isOpen = open.has(domain.id);
              const unit = `U${String(index + 1).padStart(2, '0')}`;
              return (
                <li
                  key={domain.id}
                  ref={(node) => { unitRefs.current[index] = node; }}
                  data-domain-id={domain.id}
                  data-open={isOpen}
                  className="rack-unit"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`toolbox-${domain.id}-panel`}
                      onClick={() => toggle(domain.id)}
                      className="rack-faceplate"
                    >
                      <span aria-hidden="true" className="rack-ear">
                        <span className="rack-screw" />
                        <span className="font-mono text-[10px] text-slate-500">{unit}</span>
                      </span>
                      <span aria-hidden="true" className="rack-leds">
                        <span className="rack-led rack-led-power" />
                        <span className="rack-led rack-led-activity" />
                      </span>
                      <span className="min-w-0 flex-1 text-left">
                        <span className="block truncate text-sm font-semibold text-slate-100 sm:text-base">{domain.label}</span>
                        <span className="block font-mono text-[11px] text-slate-500">{domain.technologies.length} tools</span>
                      </span>
                      <span aria-hidden="true" className="rack-vent" />
                      <ChevronDown aria-hidden="true" className="rack-chevron h-5 w-5 shrink-0 text-brand-400" />
                      <span aria-hidden="true" className="rack-ear justify-end">
                        <span className="rack-screw" />
                      </span>
                    </button>
                  </h3>
                  <div id={`toolbox-${domain.id}-panel`} aria-hidden={!isOpen} className="rack-drawer">
                    <div className="rack-drawer-inner">
                      <div className="rack-tray">
                        <p className="max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">{domain.description}</p>
                        <ul className="technology-logo-grid mt-6">
                          {domain.technologies.map((technology, i) => {
                            const visual = getTechnologyVisual(technology);
                            return (
                              <li
                                key={technology}
                                data-technology-name={technology}
                                data-technology-visual={visual.kind}
                                className="technology-logo-item"
                                style={{ transitionDelay: isOpen ? `${120 + i * 35}ms` : '0ms' }}
                              >
                                <span className="technology-logo-circle">
                                  <TechnologyLogo visual={visual} />
                                </span>
                                <span className="technology-logo-name">{technology}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
