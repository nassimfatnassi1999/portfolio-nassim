# Audit — Professional refresh (2026-12-04)

## Initial state (commit `0b67667`)

- Vite 5 + React 18 + TypeScript + Tailwind 3, bilingual EN/FR data in `src/data/portfolio.ts`, deployed on Netlify.
- Title "Cloud & DevOps Engineer / Systems & Infrastructure Administrator"; no BNA Bank experience; no VMware certification; Aviatrix listed without a Credly link.
- 16 projects, two education entries, six résumé variants (Cloud & DevOps, Software, Systems × EN/FR).
- Extra sections not in the target brief: Engineering Expertise, Infrastructure Stack, SysAdmin TTY style toggle.
- SEO: title and Person JSON-LD only; no canonical, no `ProfilePage`, no `robots.txt` / `sitemap.xml`; LinkedIn URL out of date.
- No CI workflow and no `netlify.toml` (build settings lived in the Netlify UI).
- Accent colour violet, outside the target palette.

## Gaps closed

| Area | Before | After |
|------|--------|-------|
| Experience | 5 roles | 6 roles, BNA Bank first (publishable CV responsibilities only) |
| Certifications | Aviatrix only, no verify link | VMware VCP – vSphere Foundation Administrator (2V0-16.25) + Aviatrix MCNA, both with Credly links |
| Skills | Expertise + Infrastructure + Toolbox | One "Technical Skills" rack with the 11 CV domains |
| Projects | 16, mixed | 15, labelled Professional / Academic / Freelance / Personal (old projects restored at the owner's request) |
| Résumés | 6 variants | Cloud & DevOps EN / FR (Google Drive) |
| SEO | partial | canonical, OG, Twitter, ProfilePage + Person, robots, sitemap |
| Tooling | none | `netlify.toml`, GitHub Actions CI (no deploy) |

## Confidentiality review

- No internal IPs, host names, private URLs, credentials, tokens or bank documents in `src/`, `public/` or `index.html` (grep for RFC1918 ranges, `password`, `api_key`, private keys: no hits).
- The Ops Lab game uses fictional `10.x` pod IPs inside a browser-only simulation; they are not real systems.
- BNA Bank lists only VMware vSphere/ESXi/vCenter and IBM AIX/HMC/LPAR work. A unit test fails if FlashSystem, Kubernetes, Jenkins, GitLab, or Harbor appear in that entry.
- Internal bank projects are not published (owner decision).

## Open points

- Aviatrix issue date confirmed by the owner: Sep 20, 2025.
- Certification cards use the official badge images in `public/badges/`.
- The Google Drive résumés may predate the VMware certification; the owner should refresh them.
- `dist/` is tracked in git; rebuild before committing.
