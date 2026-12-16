# Nassim Fatnassi Hnifi — Systems, Cloud & DevOps Portfolio

Bilingual (EN default / FR) portfolio of a Systems, Cloud & DevOps Engineer and VMware Certified Professional. Live site: https://nassimportfolio.netlify.app/

## Sections

Home · About · Experience · Technical Skills · Projects · Ops Lab · Certifications · Education · Contact

## Features

- Hero with portrait, credential badges, focus-area badges, Resume (EN/FR) links, LinkedIn/GitHub and a lazy-loaded 3D server rack (three.js) on desktop
- Six-role professional timeline (most recent first)
- Technical skills grouped into 10 domains, shown as a scroll-driven server rack whose units open to reveal tool logos (no proficiency percentages)
- Fifteen case studies, labelled *Professional*, *Academic*, *Freelance* or *Personal / Lab*
- Certification cards with exam, dates, skills and a "Verify Credential" link to Credly
- Complete English and French content, persistent dark/light theme and language
- Keyboard-operable navigation, reduced-motion and no-`IntersectionObserver` fallbacks
- SEO: title/description/keywords, canonical URL, Open Graph, Twitter card, `ProfilePage` + `Person` JSON-LD, `robots.txt`, `sitemap.xml`
- **Ops Lab**: a guided terminal game (Linux, Docker, Kubernetes and systemd missions) with a live infrastructure view

More: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) · [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) · [docs/VALIDATION.md](docs/VALIDATION.md) · [docs/AUDIT.md](docs/AUDIT.md)

## Ops Lab (guided game)

Section `#lab` lets visitors "run production for five minutes". They type real-looking commands into a simulated terminal and watch a live panel react (pods, containers, disk, services). Nothing leaves the browser.

| # | Mission | What the player does |
|---|---------|----------------------|
| 1 | First login | `whoami`, `ls`, `cat mission.txt` |
| 2 | Ship a container | `docker ps`, `docker run -d --name web -p 8080:80 nginx`, `curl localhost:8080` |
| 3 | Pod on fire | find a `CrashLoopBackOff` pod, read its logs, `kubectl apply` the fixed ConfigMap, roll out, verify |
| 4 | Traffic spike | `kubectl scale deployment/web --replicas=5` and watch pods spread across workers |
| 5 | Server down | `systemctl status nginx`, `df -h`, `du -sh /var/log/*`, truncate the runaway log, restart nginx, `curl -I localhost` |

Guidance: an objectives checklist, `hint` (costs 30 points, with a "Type it for me" shortcut), quick-command buttons for mobile, Tab completion, ↑/↓ history, typo suggestions and realistic error messages. Each objective is worth 100 points; the final screen shows a score, a rank and links to contact Nassim or open the résumé. Progress is saved in `localStorage` at mission boundaries.

Extra commands for curious visitors: `neofetch`, `contact`, `cv`, `helm list`, `terraform plan`, `git log`, `missions`, `history`, plus a few easter eggs.

- `src/game/engine.ts` — command parser and simulated Linux/Docker/Kubernetes/systemd behaviour (pure functions, no React)
- `src/game/missions.ts` — mission content (EN/FR), starting worlds and win conditions
- `src/game/world.ts` — world helpers (disk usage, pod names, kubectl resource aliases)
- `src/components/lab/OpsLab.tsx` — section UI: mission panel, terminal, quick commands
- `src/components/lab/LabLiveView.tsx` — live view of the simulated infrastructure

To add a mission, append an object to `missions` with a `setup()` world and ordered `objectives` (each has a `hint` command and a `done(ctx)` check), then add a playthrough case in `src/game/engine.test.ts`.

## Visual design

The palette comes from the promo video: night navy, warm cream and champagne-to-bronze gold. Gold lives in CSS variables in `src/index.css` (`--brand-50` … `--brand-950`, `--accent-400/600`); `tailwind.config.js` remaps the `slate`/`gray` neutrals to the navy→cream ramp and `sky` to gold, so every component follows it.

## Development

Requires Node.js 20 (as in CI and Netlify).

```bash
npm install
npm run dev
```

The local development server defaults to `http://localhost:5173`.

## Verification

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

The production build is written to `dist/`. Preview it locally with `npm run preview`.

## Content and UI map

- `src/data/portfolio.ts` — typed bilingual source for identity, navigation, hero, about, skill domains, experience, projects, certifications, education, contact, résumé URLs and UI labels
- `src/types/portfolio.ts` — source and localized portfolio contracts
- `src/App.tsx` — global language/theme state and approved section order
- `src/components/` — presentation and interaction modules
- `src/components/ui/` — shared console-style primitives
- `src/index.css` and `tailwind.config.js` — design tokens, shared surfaces, focus and motion behavior
- `src/data/portfolio.test.ts` — content inventory, ordering and locale-parity checks
- `src/game/engine.test.ts` — full game playthrough, parser, hints, completion and edge cases
- `src/components/lab/ops-lab-interactions.test.tsx` — typing commands in the rendered terminal
- `src/components/portfolio-render.test.tsx` — rendered structure, accessibility and preservation checks

Update visitor-facing copy in both locales in `src/data/portfolio.ts`. Keep record IDs stable and add any new technology to one skill domain and to `src/data/technologyVisuals.ts`. See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## Deployment

Static Vite build deployed on Netlify (`netlify.toml`: `npm run build`, publish `dist`). GitHub Actions (`.github/workflows/ci.yml`) runs lint, type check, tests and build on every push and pull request, with no automatic deploy. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
