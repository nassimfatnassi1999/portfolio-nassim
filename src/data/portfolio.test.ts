import { describe, expect, it } from 'vitest';
import { getPortfolio } from './portfolio';
import { getTechnologyVisual } from './technologyVisuals';

const experienceIds = ['bna-bank', 'apprensur', 'devoteam', 'capgemini-engineering', 'bh-bank', 'tunisair-technics'];
const projectIds = [
  'azure-kafka-strimzi', 'secure-linux-hosting', 'modern-cicd-architecture', 'openstack-cloud-infrastructure',
  'automated-infrastructure-provisioning', 'zabbix-supervision', 'pfsense-network-security', 'geodetection-crm',
  'stockini-erp', 'meat-halal', 'geodetectionreseaux', 'violences-hopital',
  'espreat-microservices', 'job-tracker', 'hr-trainee-management',
];
const credlyUrls = [
  'https://www.credly.com/badges/2b18119b-57a1-475c-8e5f-3f842ef0af07/public_url',
  'https://www.credly.com/badges/b518bd52-eba0-4859-aaf7-d8d671686ea2/linked_in_profile',
];

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectStrings);
  return [];
}

const ids = (items: ReadonlyArray<{ id: string }>) => items.map((item) => item.id);

describe('portfolio content', () => {
  it('lists the six experiences from most recent to oldest, BNA first', () => {
    const portfolio = getPortfolio('en');
    expect(ids(portfolio.experiences)).toEqual(experienceIds);
    expect(portfolio.experiences[0].period).toBe('Aug 2026 – Present');
    expect(portfolio.experiences[1].period).toBe('Jan 2026 – Present');
  });

  it('keeps unpublished BNA work out of the BNA experience', () => {
    const bna = getPortfolio('en').experiences[0];
    const published = [...bna.environment, ...bna.contributions].join(' ');
    for (const internal of ['FlashSystem', 'Kubernetes', 'Jenkins', 'GitLab', 'Harbor', 'RAG', 'LLM']) {
      expect(published).not.toContain(internal);
    }
  });

  it('shows VMware then Aviatrix with their dates, badges and working Credly links', () => {
    const [vmware, aviatrix] = getPortfolio('en').certifications;
    expect(vmware.title).toBe('VMware Certified Professional - VMware vSphere Foundation Administrator');
    expect(vmware.exam).toBe('2V0-16.25');
    expect(vmware.issued).toBe('Dec 2, 2026');
    expect(vmware.expires).toBe('Dec 2, 2029');
    expect(aviatrix.title).toBe('MultiCloud Network Associate (MCNA)');
    expect(aviatrix.issued).toBe('Sep 20, 2025');
    expect([vmware.badge, aviatrix.badge]).toEqual(['/badges/vmware-vcp-vvf-admin.webp', '/badges/aviatrix-ace-associate.webp']);
    expect([vmware.url, aviatrix.url]).toEqual(credlyUrls);
  });

  it('presents the fifteen projects, each with a known category', () => {
    const projects = getPortfolio('en').projects;
    expect(ids(projects)).toEqual(projectIds);
    expect(projects.slice(0, 4).map((project) => project.category)).toEqual(['professional', 'professional', 'academic', 'academic']);
    for (const project of projects) expect(['professional', 'academic', 'freelance', 'personal']).toContain(project.category);
  });

  it('offers the Cloud & DevOps résumé in both languages and picks the one matching the UI', () => {
    const english = getPortfolio('en').resumes;
    const french = getPortfolio('fr').resumes;
    expect(english.current).toBe(english.en);
    expect(french.current).toBe(french.fr);
    expect(english.en).not.toBe(english.fr);
  });

  it('keeps English and French records in parity with no blank copy', () => {
    const english = getPortfolio('en');
    const french = getPortfolio('fr');
    for (const key of ['experiences', 'projects', 'technologyDomains', 'certifications', 'education'] as const) {
      expect(ids(french[key])).toEqual(ids(english[key]));
    }
    expect(Object.keys(french.labels)).toEqual(Object.keys(english.labels));
    for (const portfolio of [english, french]) {
      expect(collectStrings(portfolio).filter((value) => value.trim() === '')).toEqual([]);
    }
  });

  it('groups skills by domain, with no proficiency percentages', () => {
    const domains = getPortfolio('en').technologyDomains;
    expect(domains).toHaveLength(10);
    for (const domain of domains) {
      expect(domain.technologies.length).toBeGreaterThan(0);
      expect(new Set(domain.technologies).size).toBe(domain.technologies.length);
    }
    expect(collectStrings(domains).some((value) => /\d+\s?%/.test(value))).toBe(false);
  });

  it('resolves a logo or monogram for every skill', () => {
    const portfolio = getPortfolio('en');
    const names = portfolio.technologyDomains.flatMap((domain) => domain.technologies);
    const unresolved = names.filter((name) => {
      try {
        getTechnologyVisual(name);
        return false;
      } catch {
        return true;
      }
    });
    expect(unresolved).toEqual([]);
  });

  it('only shows hero credential badges for certifications that exist', () => {
    const portfolio = getPortfolio('en');
    expect(portfolio.hero.certificationBadges).toEqual(['VMware Certified Professional', 'Aviatrix MultiCloud Network Associate']);
    expect(portfolio.hero.skillBadges.join(' ')).not.toMatch(/certified|certification/i);
  });
});
