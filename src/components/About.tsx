import { Github, Globe2, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import type { LocalizedPortfolio } from '../types/portfolio';
import { Section } from './Section';
import { SectionHeader } from './ui/SectionHeader';
import { SurfaceCard } from './ui/SurfaceCard';
import { TechnologyBadge } from './ui/TechnologyBadge';

export function About({ portfolio }: { portfolio: LocalizedPortfolio }) {
  return (
    <Section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow={`01 / ${portfolio.labels.about}`} title={portfolio.about.heading} align="center" />
        <div className="grid gap-8 lg:grid-cols-3">
          <SurfaceCard as="aside" className="mt-12 p-8 text-center">
            <img src={portfolio.identity.portrait} alt={portfolio.identity.name} className="mx-auto mb-6 h-36 w-36 rounded-2xl object-cover object-top ring-2 ring-brand-500/30" />
            <h3 className="text-xl font-bold">{portfolio.identity.name}</h3>
            <p className="mt-2 text-sm font-medium text-brand-700 dark:text-brand-400">{portfolio.identity.shortTitle}</p>
            <div className="my-6 flex justify-center gap-3">
              <a href={portfolio.identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 transition-colors hover:text-brand-700 dark:bg-slate-800 dark:hover:text-brand-400"><Linkedin aria-hidden="true" className="h-5 w-5" /></a>
              <a href={portfolio.identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 transition-colors hover:text-brand-700 dark:bg-slate-800 dark:hover:text-brand-400"><Github aria-hidden="true" className="h-5 w-5" /></a>
              <a href={`mailto:${portfolio.identity.email}`} aria-label={portfolio.labels.email} className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 transition-colors hover:text-brand-700 dark:bg-slate-800 dark:hover:text-brand-400"><Mail aria-hidden="true" className="h-5 w-5" /></a>
            </div>
            <div className="space-y-3 text-left text-sm text-gray-600 dark:text-gray-400">
              <p className="flex items-center gap-3"><MapPin aria-hidden="true" className="h-4 w-4 text-brand-500" /> {portfolio.identity.location}</p>
              <a href={portfolio.identity.phoneHref} className="flex items-center gap-3 transition-colors hover:text-brand-700 dark:hover:text-brand-400"><Phone aria-hidden="true" className="h-4 w-4 text-brand-500" /> {portfolio.identity.phoneDisplay}</a>
              <p className="flex items-center gap-3"><Globe2 aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-500" /><span><span className="sr-only">{portfolio.labels.languages}: </span>{portfolio.identity.languages}</span></p>
            </div>
          </SurfaceCard>
          <SurfaceCard className="mt-12 space-y-5 p-8 lg:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gray-500">{portfolio.about.profileLabel}</p>
            {portfolio.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-gray-600 dark:text-gray-300 sm:text-lg">{paragraph}</p>
            ))}
            <h3 className="pt-2 font-mono text-xs uppercase tracking-[0.18em] text-gray-500">{portfolio.labels.interests}</h3>
            <ul className="flex flex-wrap gap-2">
              {portfolio.about.interests.map((interest) => <li key={interest}><TechnologyBadge>{interest}</TechnologyBadge></li>)}
            </ul>
          </SurfaceCard>
        </div>
      </div>
    </Section>
  );
}
