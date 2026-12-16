# Content guide

All content lives in `src/data/portfolio.ts`. Every visitor-facing string is written with `text('English', 'Français')`. Run `npm test` after any change: the parity test fails if a French or English value is missing or blank.

Rules: no internal bank information (IPs, server names, private URLs, credentials, internal project names, screenshots, logs), no invented metrics, no skill percentages, no in-progress work presented as production.

## Add an experience

Add an object to `experiences`, most recent first:

```ts
{
  id: 'company-slug',
  company: 'Company',
  role: text('Role', 'Poste'),
  period: text('Jan 2027 – Present', 'Janv. 2027 – Aujourd’hui'),
  mission: text('One-line mission.', 'Mission en une ligne.'),
  environment: ['Tool A', 'Tool B'],
  contributions: [text('What you did.', 'Ce que vous avez fait.')],
}
```

Then update the expected id list in `src/data/portfolio.test.ts`.

## Add a certification

Add to `certifications`:

```ts
{
  id: 'vendor-cert',
  title: 'Exact title as on the credential',
  provider: 'Vendor',
  logo: 'Vendor',            // must exist in technologyVisuals.ts
  exam: 'EXAM-CODE',         // optional
  issued: text('Jan 1, 2027', '1 janv. 2027'),  // omit if unknown — never guess
  expires: text('Jan 1, 2030', '1 janv. 2030'),
  url: 'https://www.credly.com/badges/…',
  skills: ['Skill A', 'Skill B'],
}
```

Use the exact credential name. Add a hero badge in `hero.certificationBadges` only for a certification that exists.

## Add a skill

1. Add the name to one domain's `technologies` in `technologyDomains`.
2. Add the same name as a key in `src/data/technologyVisuals.ts`: a `simple-icons` icon, a devicon, or a fallback monogram. The test "resolves a logo or monogram for every skill" fails otherwise.

To add a domain, add `{ id, label, description, technologies }` and update the domain count in the test.

## Add a project

Add to `projects`:

```ts
{
  id: 'project-slug',
  category: 'professional', // 'academic' | 'freelance' | 'personal'
  status: text('Company or school', 'Entreprise ou école'),
  title: text('Title', 'Titre'),
  subtitle: text('…', '…'),
  problem: text('…', '…'),
  architecture: text('A → B → C', 'A → B → C'),
  role: text('…', '…'),
  outcome: scope('Scope delivered, no invented numbers.', '…'),
  technologies: ['…'],
  links: [],                 // public repository or demo only
}
```

Update the project id list in `src/data/portfolio.test.ts`.

## Résumés

`resumes.en` / `resumes.fr` hold the Google Drive links. Replace the URL to publish a new version; the PDFs themselves are not stored in this repository.
