import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { getPortfolio } from '../data/portfolio';
import { getReducedMotionPreference } from '../hooks/useReducedMotion';
import { InfrastructureBackdrop } from './InfrastructureBackdrop';
import { About } from './About';
import { Experience } from './Experience';
import { Projects } from './Projects';
import { ProjectDetailsDialog } from './projects/ProjectDetailsDialog';
import { InfrastructureTerminal } from './InfrastructureTerminal';
import { ProductionToolbox } from './ProductionToolbox';
import { Certifications } from './Certifications';
import { Education } from './Education';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { NavBar } from './NavBar';
import { OpsLab } from './lab/OpsLab';
import { SectionHeader } from './ui/SectionHeader';
import { StatusIndicator } from './ui/StatusIndicator';
import { SurfaceCard } from './ui/SurfaceCard';
import { TechnologyBadge } from './ui/TechnologyBadge';
import { TerminalWindow } from './ui/TerminalWindow';
import indexSource from '../../index.html?raw';

const escapeText = (value: string) => value
  .replace(/&/g, '&amp;')
  .replace(/'/g, '&#x27;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const sectionOrder = ['home', 'about', 'experience', 'skills', 'projects', 'lab', 'certifications', 'education', 'contact'];

describe('portfolio rendering', () => {
  it('ships the SEO metadata, canonical URL and structured data', () => {
    expect(indexSource).toContain('<title>Nassim Fatnassi Hnifi | Systems, Cloud &amp; DevOps Engineer | VMware Certified Professional</title>');
    expect(indexSource).toContain('<link rel="canonical" href="https://nassimportfolio.netlify.app/" />');
    for (const property of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card', 'twitter:image']) {
      expect(indexSource).toContain(`"${property}"`);
    }
    expect(indexSource).toContain('"@type": "ProfilePage"');
    expect(indexSource).toContain('"@type": "Person"');
    expect(indexSource).toContain('https://www.linkedin.com/in/nassim-fatnassi-hnifi');
    expect(indexSource).not.toContain('a1698a186');
  });

  it('renders the approved sections in navigation order with labelled controls', () => {
    const markup = renderToStaticMarkup(<App />);
    expect(markup.match(/<h1\b/g)).toHaveLength(1);
    expect(markup).toContain('<main id="main-content"');
    expect(markup).toContain('<nav aria-label=');
    expect(markup).toContain('<footer');
    expect(markup).not.toContain('aria-live=');

    const sectionIds = [...markup.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((match) => match[1]);
    expect(sectionIds).toEqual(sectionOrder);
    expect(getPortfolio('en').navigation.map((item) => item.id)).toEqual(sectionOrder);
    for (const removed of ['id="expertise"', 'id="infrastructure"', 'id="toolbox"', 'data-ui-style', 'sysadmin-only']) {
      expect(markup).not.toContain(removed);
    }

    for (const match of markup.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
      const [, , attributes, children] = match;
      const visibleText = children.replace(/<[^>]+>/g, '').trim();
      expect(visibleText.length > 0 || attributes.includes('aria-label=')).toBe(true);
    }
  });

  it.each(['en', 'fr'] as const)('shows the hero identity, credential badges, both résumés and social links in %s', (locale) => {
    const portfolio = getPortfolio(locale);
    const hero = renderToStaticMarkup(
      <Hero portfolio={portfolio} language={locale} onProjectsClick={() => undefined} onContactClick={() => undefined} onLabClick={() => undefined} />,
    );
    for (const value of [portfolio.identity.name, portfolio.identity.title, portfolio.identity.headline, portfolio.identity.description]) {
      expect(hero).toContain(escapeText(value));
    }
    for (const badge of [...portfolio.hero.certificationBadges, ...portfolio.hero.skillBadges]) expect(hero).toContain(escapeText(badge));
    for (const href of [portfolio.resumes.en, portfolio.resumes.fr, portfolio.identity.linkedin, portfolio.identity.github, portfolio.identity.portrait]) {
      expect(hero).toContain(href);
    }
    expect(hero).toContain('data-lab-cta');
  });

  it('renders the about narrative, languages, interests and contact links', () => {
    const portfolio = getPortfolio('en');
    const about = renderToStaticMarkup(<About portfolio={portfolio} />);
    for (const paragraph of portfolio.about.paragraphs) expect(about).toContain(escapeText(paragraph));
    for (const interest of portfolio.about.interests) expect(about).toContain(escapeText(interest));
    expect(about).toContain(escapeText(portfolio.identity.languages));
    for (const href of [portfolio.identity.linkedin, portfolio.identity.github, `mailto:${portfolio.identity.email}`, portfolio.identity.phoneHref]) {
      expect(about).toContain(href);
    }
  });

  it.each(['en', 'fr'] as const)('renders the experience timeline and project carousel in order in %s', (locale) => {
    const portfolio = getPortfolio(locale);
    const experience = renderToStaticMarkup(<Experience experiences={portfolio.experiences} labels={portfolio.labels} />);
    const projects = renderToStaticMarkup(<Projects projects={portfolio.projects} labels={portfolio.labels} />);

    const experiencePositions = portfolio.experiences.map((item) => experience.indexOf(`data-experience-id="${item.id}"`));
    expect(experiencePositions).toHaveLength(6);
    expect(experiencePositions.every((position) => position >= 0)).toBe(true);
    expect(experiencePositions).toEqual([...experiencePositions].sort((a, b) => a - b));
    for (const item of portfolio.experiences) {
      for (const contribution of item.contributions) expect(experience).toContain(escapeText(contribution));
    }

    const projectPositions = portfolio.projects.map((item) => projects.indexOf(`data-project-id="${item.id}"`));
    expect(projectPositions.every((position) => position >= 0)).toBe(true);
    expect(projectPositions).toEqual([...projectPositions].sort((a, b) => a - b));
    for (const label of [portfolio.labels.categoryProfessional, portfolio.labels.categoryAcademic]) expect(projects).toContain(`>${label}</span>`);
    expect(projects).toContain(`01 / ${String(portfolio.projects.length).padStart(2, '0')}`);
    expect(projects.match(/data-project-card=/g)).toHaveLength(portfolio.projects.length);
  });

  it.each(['en', 'fr'] as const)('renders complete project evidence in the details dialog in %s', (locale) => {
    const portfolio = getPortfolio(locale);
    const renderDialog = (index: number) => renderToStaticMarkup(
      <ProjectDetailsDialog
        project={portfolio.projects[index]}
        category={portfolio.labels.categoryProfessional}
        labels={portfolio.labels}
        returnFocusTo={null}
        onClose={() => undefined}
      />,
    );
    const pipeline = renderDialog(0);
    const project = portfolio.projects[0];
    expect(pipeline).toContain('role="dialog"');
    expect(pipeline).toContain('aria-modal="true"');
    for (const value of [project.title, project.subtitle, project.problem, project.role, project.outcome.text]) expect(pipeline).toContain(escapeText(value));
    for (const technology of project.technologies) expect(pipeline).toContain(`>${escapeText(technology)}<`);
    expect(pipeline).toContain('data-architecture-kind="pipeline"');
    expect(renderDialog(3)).toContain('data-architecture-kind="text"');
  });

  it.each(['en', 'fr'] as const)('renders the skills rack with every domain open and every skill visual in %s', (locale) => {
    const portfolio = getPortfolio(locale);
    const toolbox = renderToStaticMarkup(<ProductionToolbox portfolio={portfolio} />);
    expect(toolbox).toContain('id="skills"');
    // Without scroll observation (server render) every unit renders open.
    expect(toolbox.match(/aria-expanded="true"/g)).toHaveLength(portfolio.technologyDomains.length);
    const skills = portfolio.technologyDomains.flatMap((domain) => domain.technologies);
    expect(toolbox.match(/data-technology-visual=/g)).toHaveLength(skills.length);
    for (const skill of skills) expect(toolbox).toContain(`data-technology-name="${escapeText(skill)}"`);
    expect(toolbox).toMatch(/data-technology-name="VMware vSphere"[^>]*data-technology-visual="brand"/);
    expect(toolbox).toMatch(/data-technology-name="IBM AIX"[^>]*data-technology-visual="fallback"/);
  });

  it.each(['en', 'fr'] as const)('renders matching certification cards with Credly links that open a new tab in %s', (locale) => {
    const portfolio = getPortfolio(locale);
    const certifications = renderToStaticMarkup(<Certifications certifications={portfolio.certifications} labels={portfolio.labels} />);
    const ids = [...certifications.matchAll(/data-certification-id="([^"]+)"/g)].map((match) => match[1]);
    expect(ids).toEqual(['vmware-vcp-vvf-admin', 'aviatrix-multicloud-network-associate']);
    for (const certification of portfolio.certifications) {
      expect(certifications).toContain(`href="${certification.url}" target="_blank" rel="noopener noreferrer"`);
      expect(certifications).toContain(escapeText(certification.title));
      expect(certifications).toContain(escapeText(certification.expires));
      for (const skill of certification.skills) expect(certifications).toContain(escapeText(skill));
    }
    expect(certifications.match(new RegExp(escapeText(portfolio.labels.verifyCredential), 'g'))).toHaveLength(2);
  });

  it.each(['en', 'fr'] as const)('renders education, contact and both résumés in %s', (locale) => {
    const portfolio = getPortfolio(locale);
    const education = renderToStaticMarkup(<Education education={portfolio.education} heading={portfolio.labels.education} />);
    const contact = renderToStaticMarkup(<Contact portfolio={portfolio} />);
    const footer = renderToStaticMarkup(<Footer portfolio={portfolio} />);

    expect(education.match(/data-education-id=/g)).toHaveLength(1);
    expect(education).toContain(escapeText(portfolio.education[0].degree));
    expect(contact).toContain(escapeText(portfolio.contact.heading));
    for (const href of [portfolio.identity.linkedin, portfolio.identity.github, `mailto:${portfolio.identity.email}`, portfolio.identity.phoneHref, portfolio.resumes.en, portfolio.resumes.fr]) {
      expect(contact).toContain(href);
    }
    for (const href of [portfolio.identity.linkedin, portfolio.identity.github, `mailto:${portfolio.identity.email}`]) expect(footer).toContain(href);
    expect(footer).toContain(escapeText(portfolio.identity.title));
  });

  it('keeps the terminal fallback localized without live announcements', () => {
    const portfolio = getPortfolio('fr');
    const terminal = renderToStaticMarkup(<InfrastructureTerminal portfolio={portfolio} />);
    expect(terminal).toContain(escapeText(portfolio.identity.title));
    expect(terminal).toContain(portfolio.labels.terminalOperational);
    expect(terminal).toMatch(/<div role="region"[^>]*>[\s\S]*?whoami/);
    expect(terminal).not.toContain('aria-live=');
  });

  it.each(['en', 'fr'] as const)('renders the guided Ops Lab with an accessible terminal in %s', (locale) => {
    const portfolio = getPortfolio(locale);
    const lab = renderToStaticMarkup(<OpsLab portfolio={portfolio} language={locale} onContactClick={() => undefined} />);

    expect(lab).toContain('id="lab"');
    expect(lab).toContain(escapeText(portfolio.labels.labTitle));
    expect(lab).toContain('role="log"');
    expect(lab).toContain('for="ops-lab-input"');
    expect(lab).toContain('data-objective="whoami"');
    expect(lab).toContain(locale === 'fr' ? 'Première connexion' : 'First login');
    expect(lab).not.toContain('aria-live=');
  });

  it('links the résumé matching the navigation language', () => {
    const props = {
      navIds: sectionOrder,
      onNavClick: () => undefined,
      toggleLanguage: () => undefined,
      dark: true,
      toggleTheme: () => undefined,
      menuOpen: false,
      setMenuOpen: () => undefined,
    };
    const english = renderToStaticMarkup(<NavBar {...props} portfolio={getPortfolio('en')} language="en" />);
    const french = renderToStaticMarkup(<NavBar {...props} portfolio={getPortfolio('fr')} language="fr" />);
    expect(english).toContain(getPortfolio('en').resumes.en);
    expect(french).toContain(getPortfolio('fr').resumes.fr);
  });

  it('renders shared surfaces with semantic visible content', () => {
    const markup = renderToStaticMarkup(
      <>
        <InfrastructureBackdrop />
        <SectionHeader eyebrow="01 / About" title="About Me" description="Profile." />
        <SurfaceCard as="article"><p>Reliable infrastructure</p></SurfaceCard>
        <TechnologyBadge>Linux</TechnologyBadge>
        <StatusIndicator label="Operational" />
        <TerminalWindow title="nassim@infra:~$"><p>whoami</p></TerminalWindow>
      </>,
    );
    for (const value of ['aria-hidden="true"', '<article', 'About Me', 'Reliable infrastructure', 'Linux', 'Operational', 'whoami']) {
      expect(markup).toContain(value);
    }
  });

  it('defaults to reduced motion when a media query is unavailable', () => {
    expect(getReducedMotionPreference()).toBe(true);
    expect(getReducedMotionPreference({ matches: false })).toBe(false);
    expect(getReducedMotionPreference({ matches: true })).toBe(true);
  });
});
