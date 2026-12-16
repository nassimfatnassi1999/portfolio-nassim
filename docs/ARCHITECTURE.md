# Architecture

Static single-page app: Vite 5, React 18, TypeScript, Tailwind CSS 3. No backend; everything is built to `dist/` and served by Netlify.

```
index.html                 SEO head, JSON-LD, pre-paint theme script
src/main.tsx               React entry
src/App.tsx                language + theme state, section order, document title/description per language
src/data/portfolio.ts      single bilingual content source + getPortfolio(locale)
src/data/technologyVisuals.ts  skill name -> logo (simple-icons / devicons) or monogram
src/types/portfolio.ts     source (LocalizedText) and localized contracts
src/components/            one component per section
  Hero, About, Experience, ProductionToolbox (#skills), Projects, lab/OpsLab,
  Certifications, Education, Contact, NavBar, Footer
  three/ServerRack3D.tsx   plain three.js, lazy-loaded chunk, desktop only
  ui/                      shared primitives (SectionHeader, SurfaceCard, TechnologyLogo, …)
src/game/                  Ops Lab engine (pure functions) and missions
src/index.css              design tokens (CSS variables) and component CSS
public/                    images, robots.txt, sitemap.xml
```

## Data flow

`portfolioSource` stores every visitor-facing string as `{ en, fr }`. `getPortfolio(locale)` flattens it into a `LocalizedPortfolio`, which `App` passes to each section. Switching language re-renders with the other locale; the choice is saved in `localStorage`.

## Rendering notes

- The 3D rack is `React.lazy` + `Suspense`, only mounted on wide screens without reduced motion; a terminal is the fallback.
- The skills rack opens units with an `IntersectionObserver`; with reduced motion or no observer, all units start open.
- Theme (`dark` class) is applied before first paint by an inline script in `index.html`.

## Tests

Vitest + jsdom: content inventory and EN/FR parity (`src/data/portfolio.test.ts`), rendered structure, SEO head and accessibility (`src/components/portfolio-render.test.tsx`), carousel/dialog and Ops Lab interactions, and the game engine.
