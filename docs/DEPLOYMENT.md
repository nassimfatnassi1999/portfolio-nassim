# Deployment

Hosting: Netlify, site https://nassimportfolio.netlify.app/. Build settings are in `netlify.toml` (`npm run build`, publish `dist`, Node 20).

## Validate locally

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

## CI

`.github/workflows/ci.yml` runs Checkout → Install → Lint → Type check → Tests → Build → Validation (checks `dist/index.html`, `robots.txt`, `sitemap.xml` and the canonical link) on pushes and pull requests. It never deploys.

## Release

1. Push the branch and open a pull request into `main`.
2. Wait for CI to pass and review the Netlify deploy preview (if previews are enabled for the site).
3. Merge into `main` once validated. Netlify builds `main` if the site is linked to the repository; otherwise deploy manually:

```bash
npx netlify-cli deploy --build            # draft URL to check
npx netlify-cli deploy --build --prod     # production, after validation
```

## Rollback

- Netlify UI → Deploys → pick the previous published deploy → **Publish deploy** (instant, no rebuild).
- Or in git, without rewriting history: `git revert <merge-commit> -m 1` on `main`, then push.
