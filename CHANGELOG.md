# Changelog

Alle noemenswaardige wijzigingen aan dit project. Nieuwste bovenaan.
Format gebaseerd op [Keep a Changelog](https://keepachangelog.com/nl/1.1.0/).

Categorieën: **Toegevoegd**, **Gewijzigd**, **Opgelost**, **Verwijderd**, **Beveiliging**, **Onderhoud**.

## [Unreleased]

### Opgelost
- Onbekend adres onder `/post/` geeft nu een 404 in plaats van een 502. Een post zonder afbeelding laat de pagina niet meer crashen.

### Verwijderd
- Openbare testpagina `/debugger` en de bijbehorende `LayoutEmptyDebug.astro`.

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
