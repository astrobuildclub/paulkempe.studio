# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

## [Unreleased]

### Onderhoud
- `@types/node` als eigen devDependency: het kwam toevallig mee met een ander pakket, waardoor `astro check` faalde zodra Dependabot de lockfile vernieuwde.
- `accessible-astro-components` 2 → 5: `SkipLinks` heet nu `SkipLink`; de klasse `darkmode` staat op `<html>` in plaats van `<body>`. Themaknop en skiplink houden hun oude vormgeving.
- GSAP 3.15, Lenis 1.3 en `prettier-plugin-astro` 1.
- Dependabot slaat TypeScript 7 over (`@astrojs/check` ondersteunt 5 en 6) en houdt `@types/node` op 22.

## [2026-12-22] (PR #52, #53)

### Gewijzigd
- Astro 5 → 7, Sanity 4 → 6, React 18 → 19, `@astrojs/netlify` 6 → 8 en `astro-portabletext` 0.12 → 1. `compressHTML: true` houdt de spaties tussen elementen zoals ze waren.
- Schema Markup in de Studio: eigen schema met dezelfde type- en veldnamen in plaats van `@operationnation/sanity-plugin-schema-markup` (alleen Sanity 3). Geen migratie; alleen het type Person is nog te kiezen.

### Opgelost
- Onbekend adres onder `/post/` geeft nu een 404 in plaats van een 502. Een post zonder afbeelding laat de pagina niet meer crashen.

### Verwijderd
- Openbare testpagina `/debugger` en de bijbehorende `LayoutEmptyDebug.astro`.
- Ongebruikte pakketten: Solid, `sanity-plugin-mux-input`, `ionicons`, `sass-loader`, `utopia-core`.

### Beveiliging
- `npm audit` van 72 naar 35 meldingen (kritiek 4 → 0, hoog 19 → 3). De rest zit in bouwtools van Sanity, Netlify en Astro en heeft nog geen passende update.
- `SANITY_API_READ_TOKEN` wordt pas op de server uitgelezen (`astro:env`), zodat de waarde niet in de build terechtkomt.

### Onderhoud
- Vastzettingen op `@sanity/astro`, `@astrojs/language-server` en `tar` weg, net als `legacy-peer-deps` in `.npmrc`.
- Dependabot slaat Sanity 7 en `@sanity/code-input` 8 (Node 24) over.

## [2026-12-22] (PR #47, #48, #51)

### Gewijzigd
- `netlify.toml`: buildcommando `npm ci && npm run build`, zodat Netlify precies de versies uit de lockfile gebruikt. De `ignore`-regel vergelijkt nu ook met `HEAD^` (zie `_standards/DEPLOY.md`), anders kan een merge ten onrechte worden overgeslagen.
- Project verhuisd van All This naar MIERAS: repo is nu `mieras/paulkempe.studio`, pakketnaam `paulkempe.studio` in plaats van `sane-starter`.

### Beveiliging
- `npm audit fix` zonder nieuwe majors van directe pakketten. De rest vraagt Astro 7 of Sanity 6 en volgt apart.

### Onderhoud
- `@sanity/astro` vastgezet op 3.2.10: 3.6 trekt pakketten mee die React 19 vereisen, de site draait op React 18.
- `@astrojs/language-server` via `overrides` op 2.16.5: vanaf 2.17 mist `astro check` een pakket (`@emnapi/runtime`) en blijft de build hangen op een installatievraag.
- `.env.example`: het Sanity-token moet concepten mogen lezen ("All documents, including drafts").

## [2026-10-11] (PR #35, #36)

### Gewijzigd
- Deploy-workflow volgens `_standards/DEPLOY.md`: features via PR naar `staging` (branch deploy op `staging--paulkempe.netlify.app`), gebundelde releases naar `main`. Branch protection op `staging`.
- `netlify.toml` (nieuw, alleen de `ignore`-regel; buildinstellingen staan in de Netlify-UI): geen build bij commits met alleen documentatie.

### Onderhoud
- Node 22 vastgezet: `.nvmrc` en `NODE_VERSION` in `netlify.toml`.
- `.netlify/` uit git gehaald (stond al in `.gitignore`); `.claude/` toegevoegd aan `.gitignore`.
- README: Netlify-sitenaam `paulkempe` ingevuld.
- `.github/dependabot.yml`: wekelijkse updates naar `staging`, gegroepeerd (Astro, Sanity, minor/patch).

## [2026-10-07] (PR #34)

### Opgelost
- Presentation tool na navigatie: de adresbalk bleef op `/api/preview` staan en het documentpaneel toonde de vorige pagina. Eigen `VisualEditing`-component (`src/sanity/components/VisualEditing.tsx`) met een history-adapter, op basis van de al aanwezige dependency `@sanity/visual-editing`.

## [2026-10-06] (PR #33)

### Toegevoegd
- Visual Editing volgens `~/Code/_standards/SANITY.md`: `/api/preview` (valideert het preview-secret van de Studio en zet een cookie, ondertekend met `SANITY_API_READ_TOKEN` en 12 uur geldig, zodat een zelfgezette cookie niets doet), `/api/preview/disable` en `src/middleware.ts` (drafts alleen met geldige cookie én in de iframe van de Presentation tool; responses met preview-cookie krijgen `Cache-Control: private, no-store`).
- Presentation tool: `previewMode` in `sanity.config.ts`, en `resolve.ts` koppelt nu ook de `pages`-documenten (homepage, about, contact) aan URL's.
- `.env.example`, `CHANGELOG.md`, `AGENTS.md` en `CLAUDE.md`.

### Gewijzigd
- `loadQuery()` bepaalt Visual Editing per request i.p.v. per build; perspective `drafts` i.p.v. het verouderde `previewDrafts`.
- Site settings lopen via `loadQuery()` (drafts zichtbaar in de preview) en worden met `stegaClean()` schoongemaakt; de query pakt het singleton-document `siteSettings` op id i.p.v. `[1]`.
- README herschreven volgens de standaard.

### Verwijderd
- `PUBLIC_SANITY_VISUAL_EDITING_ENABLED`: zette drafts en stega bij de build aan voor álle bezoekers.

### Onderhoud
- Dependency `@sanity/preview-url-secret` toegevoegd.
