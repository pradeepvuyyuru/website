# Pradeep Vuyyuru — Software & Security

An editorial, responsive portfolio built with Next.js 16, React 19, TypeScript, and Framer Motion. Content follows the supplied November 2026 résumé.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Next.js, normally http://localhost:3000. Dependencies are already installed in the Developer checkout. `npm run build` creates the production build; `npm start` serves it.

## Structure

- `src/components/Portfolio.tsx`: current one-page portfolio, native section links, project diagrams/disclosures, and contact actions.
- `src/components/HeroArtwork.tsx`: original scalable systems illustration, rendered in SVG.
- `src/app/portfolio-content.ts`: typed résumé-backed projects, experience, education, and skills.
- `src/app/globals.css`: canonical visual tokens, layout, responsive states, and accessibility preferences.
- `src/app/layout.tsx`: metadata and self-hosted Archivo / Instrument Sans / IBM Plex Mono.
- `public/resume.pdf`: supplied Pradeep Vuyyuru résumé. Replace alongside content updates.
- `public/fonts`: open-source font files and their OFL licenses.
- `DESIGN.md`: design direction, references, token ownership, and interaction decisions.

The page uses native document scrolling with Work, Experience, About, and Contact anchors. All four projects are visible; each includes an inline disclosure for technical detail. Keyboard focus and system reduced-motion preferences are supported. Diagrams are explanatory illustrations rather than live telemetry. Contact uses direct email, LinkedIn, GitHub, and a clipboard action with failure feedback.

Earlier portfolio components and content remain in the repository as reference and are not imported into the current page. The legacy contact form and validated EmailJS endpoint remain intact but are not used by the current UI. No real email is sent during verification.

## Verification

```sh
npx tsc --noEmit --incremental false
npx eslint src/components/Portfolio.tsx src/app/portfolio-content.ts src/app/page.tsx src/app/layout.tsx
npm run build
```

The repository-wide lint also includes legacy components; their pre-existing findings are separate from the current portfolio.

## Design references

Research informed the restraint, content hierarchy, and purposeful motion; the layout and project diagrams are original to this portfolio.

- https://paco.me/writing/redesign-2021
- https://rauno.me/
- https://emilkowal.ski/
- https://emilkowal.ski/ui/you-dont-need-animations
- https://motion.dev/docs/react-accessibility

## Hosting

This remains the existing local Next.js project, including its server endpoint. It has not been migrated to another hosting service or published as part of the redesign. Use a Next.js-capable host for production.
