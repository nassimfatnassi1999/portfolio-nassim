# Changelog

## 2.0.0 — Professional refresh (branch `refactor/professional-portfolio-2026`)

### Added
- BNA Bank experience (Aug 2026 – Present) limited to publishable VMware and IBM AIX responsibilities.
- VMware Certified Professional - VMware vSphere Foundation Administrator (2V0-16.25) certification and Credly links for both certifications.
- Hero headline, credential and focus-area badges, portrait and Resume EN/FR buttons.
- About interests, languages, 10 skill domains matching the CV.
- Project categories (*Professional* / *Academic*).
- SEO: canonical URL, Open Graph/Twitter, `ProfilePage` + `Person` JSON-LD, `robots.txt`, `sitemap.xml`.
- `netlify.toml`, GitHub Actions CI (no deploy) and `docs/`.

### Changed
- Title: Systems, Cloud & DevOps Engineer. LinkedIn URL updated to `/in/nassim-fatnassi-hnifi`.
- Navigation order: Home, About, Experience, Skills, Projects, Ops Lab, Certifications, Education, Contact.
- Accent colour from violet to blue `#2563EB`.

### Scroll storytelling
- Hero: "PORTFOLIO" watermark typed in and drifting on scroll, name revealed line by line, counters (companies, tools, certifications) computed from the content.
- Condensed display headings (Anton) with outlined title watermarks.
- Sections and cards fade/blur in on scroll; project architectures light up node by node with check marks.
- Closing "An engineer who keeps your systems automated." band and a reading-progress bar.
- Official VMware and Aviatrix badge images on certification cards; Aviatrix issue date Sep 20, 2025.
- All motion is disabled with `prefers-reduced-motion`.

### Projects and palette
- Eleven earlier projects are back (15 in total), with *Freelance* and *Personal / Lab* categories.
- Palette taken from the promo video (night navy, warm cream, champagne/bronze gold) replaces the cyan/blue palette.

### Removed
- Engineering Expertise and Infrastructure Stack sections.
- SysAdmin TTY visual style and its toggle.
- ISET Béja education entry; Software and Systems résumé variants; hero fact counters.

## 1.1.0

### Added
- **Ops Lab** (`#lab`): a guided, bilingual terminal game with five missions (Linux basics, Docker, a Kubernetes CrashLoopBackOff incident, scaling, and a full-disk web server outage), a live infrastructure panel, hints, scoring, Tab completion and command history.
- **SysAdmin TTY style**: a second visual style (green phosphor console / paper ops log) with a TTY/GUI toggle in the navigation.
- "Play the Ops Lab" call to action under the hero terminal and an "Ops Lab" navigation entry.
- Tests for the game engine (full playthrough) and for terminal interactions.

### Fixed
- Dark mode no longer flashes white on page load: theme and style are applied before the first paint.
- `localStorage` access is guarded, so the site keeps working when storage is blocked (private browsing).
- The hero typing animation no longer leaves an un-cleared timer behind when the language changes.
- Decorative icons (hero buttons, About and Footer links) are hidden from screen readers.
- Navigation links never wrap onto two lines.
- Package renamed from the Vite starter name to `portfolio-nassim`.
