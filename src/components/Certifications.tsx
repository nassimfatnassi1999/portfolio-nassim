import { ExternalLink } from 'lucide-react';
import type { Certification } from '../types/portfolio';
import { Section } from './Section';
import { SectionHeader } from './ui/SectionHeader';
import { SurfaceCard } from './ui/SurfaceCard';
import { TechnologyBadge } from './ui/TechnologyBadge';

type CertificationsProps = { certifications: Certification[]; labels: Record<string, string> };

// Every card shares one structure: badge, title, issuer, dates, skills, verify link.
export function Certifications({ certifications, labels }: CertificationsProps) {
  return (
    <Section id="certifications" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow={`06 / ${labels.certifications}`} title={labels.certifications} description={labels.certificationsIntro} />
        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {certifications.map((certification) => (
            <li key={certification.id} className="flex">
              <SurfaceCard as="article" data-certification-id={certification.id} className="flex w-full flex-col p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <img src={certification.badge} alt="" width={96} height={96} loading="lazy" decoding="async" className="h-24 w-24 shrink-0 rounded-xl bg-white object-contain p-1.5 shadow-sm ring-1 ring-slate-200 dark:ring-slate-700" />
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-slate-950 dark:text-slate-50">{certification.title}</h3>
                    <p className="mt-1 font-medium text-brand-700 dark:text-brand-400">{certification.provider}</p>
                  </div>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs sm:grid-cols-3">
                  {certification.exam && <div><dt className="text-slate-500">{labels.exam}</dt><dd className="font-semibold">{certification.exam}</dd></div>}
                  {certification.issued && <div><dt className="text-slate-500">{labels.issued}</dt><dd className="font-semibold">{certification.issued}</dd></div>}
                  <div><dt className="text-slate-500">{labels.expires}</dt><dd className="font-semibold">{certification.expires}</dd></div>
                </dl>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">{labels.certificationSkills}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {certification.skills.map((skill) => <li key={skill}><TechnologyBadge>{skill}</TechnologyBadge></li>)}
                </ul>
                <a
                  href={certification.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-6 font-semibold text-brand-700 transition-colors hover:text-brand-800 dark:text-brand-400"
                >
                  {labels.verifyCredential}<ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              </SurfaceCard>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
