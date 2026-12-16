# Validation — 2026-12-04

Run on macOS, Node 22.22.3, branch `refactor/professional-portfolio-2026`.

| Check | Command | Result |
|-------|---------|--------|
| Lint | `npm run lint` | pass, 0 problems |
| Type check | `npm run typecheck` | pass, 0 errors |
| Tests | `npm test` | 52 passed / 52 (5 files) |
| Build | `npm run build` | pass in 1.2 s |
| JSON-LD | parsed with Python `json.loads` | valid |

## Build output

| File | Size | Gzip |
|------|------|------|
| `index.html` | 5.20 kB | 1.68 kB |
| main CSS | 60.13 kB | 11.46 kB |
| main JS | 430.16 kB | 148.10 kB |
| `ServerRack3D` (lazy, desktop only) | 482.30 kB | 123.00 kB |

Lighthouse was not run.

## Browser check (dev server, Chromium)

- Sections render in order: home, about, experience, skills, projects, lab, certifications, education, contact.
- Title and `<html lang>` switch with the language (EN ↔ FR).
- Certification cards show exam, dates, skills and Credly links (both URLs open the expected badge path).
- Résumé links point to the EN and FR Google Drive files.
- `--accent-600` resolves to `37 99 235` (#2563EB).
- No runtime errors on a fresh load.

## Security grep

No RFC1918 IPs, passwords, API keys or private keys in `src/` (outside the Ops Lab simulation), `public/` or `index.html`.
