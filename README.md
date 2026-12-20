# Sjoerds projecten

## Staging and production on Vercel

Vercel project: `schuurvuur/appcollectionv1`, linked to `sjoerdvanloon/AppCollectionV1`. Production: https://www.sjoerdvanloon.nl (`sjoerdvanloon.nl` redirects there; DNS at OVH). https://appcollectionv1.vercel.app keeps working.

App links in `dist/projects.js` and `status/apps.mjs` use the apps' own subdomains (`<name>.sjoerdvanloon.nl`) where one exists; the other apps keep their Vercel or ChatGPT Sites address.

1. Open a feature PR into `staging` (or push to it). A feature branch gets no Vercel deployment (`git.deploymentEnabled` in `vercel.json`): look at it locally. Only `staging` has a preview online, at the stable branch URL listed in Vercel.
2. When everything that belongs together is on `staging`, open one release PR from `staging` into `main`. `npm run check` must pass; look at the `staging` preview before merging.
3. Merge the PR to publish production. GitHub protects `main`, including administrators, against direct pushes, force pushes and deletion. No approving review is required so the repository owner can merge their own passing PR.

Production tracks `main`. The production build additionally checks public GitHub PR metadata and refuses any commit that is not a merged PR's merge commit into this repository's `main`. Verification failures block production. Preview builds do not require a merge. No CI deployment tokens are needed; Vercel uses its GitHub integration. Vercel account administrators can still change project settings; the release policy applies to this configured workflow.

Run `npm ci` and `npm run build` with Node.js 22 to run catalogue, asset and release-policy checks. The application remains static; Vercel serves `dist/`. Opening `dist/index.html` directly still works.

Een kleine statische projectindex met zoeken, categorieën en projectdetails.

De inhoud staat in `dist/projects.js`. Pas daar projecten, live links, broncode, documentatie, tech stack en gebruikstekst aan. Ontbrekende gegevens zijn bewust leeg. Links kunnen een account vereisen.

Bronnen: beschikbare chatgeschiedenis, lokale project-README’s en package.json, Git-remotes, Sites-overzicht en Vercel-projectdomeinen. Geen inloggegevens of persoonlijke chatinhoud opgenomen.

Open `dist/index.html` direct in een browser of serveer de map `dist` via een statische HTTP-server. Geen installatie of build nodig. Lettertypen laden optioneel via Google Fonts, met lokale terugvallettertypen.

## Layouts and illustrations

The default Compact view has illustrated cards and no introductory banner. Switch to Posters in the header for the original large poster cards and introduction. The Tech stack switch hides technical tags on cards; full project details remain available. Pin projects to move them to the top or use the Favorites filter.

Layout, tech-stack visibility and favorites are saved in browser-local storage (`appcollection.preferences.v1`); nothing is sent to a server. If storage is unavailable, the controls still work for the current visit. Search and category selections remain in place when switching layouts.

Compact cards and the Details dialog use the name-based tile mappings in `dist/app.js` for projects in the original illustration atlas. Other projects load a WebP from `dist/assets/illustrations/`, with the atlas's compass star as the fallback. Posters use their geometric themes.

To illustrate a new project, save a 512 × 512 WebP as `dist/assets/illustrations/<slug>.webp`. Lowercase the name, replace each run of characters outside `a–z` and `0–9` with a dash, and trim leading and trailing dashes. For example, Gaming Together Matters uses `gaming-together-matters.webp`. Aim for under 80 KB. Run `npm test` to check that every project has an illustration and that each required WebP is under 200 KB.

Categories: Spellen, Creatief, Muziek, AI, Tools, Experimenten and **Bouwstenen** (building blocks): the shared modules and services the apps are built from. **Alles** shows every app and tool but leaves the building blocks out. They have their own filter at the end of the row, and `#bouwstenen` in the URL opens it.

A project with a page that explains how it works, with demos, has its address in `lesson`. The card gets a **Zo werkt het** link, and the filter **Uitleg** (`/#uitleg`) shows all of them. `lesson` has to open without signing in.

In `dist/projects.js`, a building block has `category: 'Bouwstenen'` and a `kind`:
- `kind: 'library'` marks a module you build into an app. The card says Module and keeps `url` empty. With `example`, the card gets a Voorbeeld link to a public page where the module can be seen at work (AssetKit: Voxel Siege's catalogue).
- `kind: 'service'` marks a shared hosted service, such as ErrorLog or FeedbackKit. It keeps its `url`.

A tool that only runs on your own computer has `local: true` and no `url`; its card says Alleen lokaal (HomeNetwork). An app that runs on the NAS and answers only inside the home network has `home: true` and its `url`; its card says Alleen thuisnetwerk (RedditSaver). It stays out of `status/apps.mjs`, because the status page cannot reach it. `tests/site.test.mjs` checks these rules.

`#project-<slug>` in the URL opens a project's details, for example `#project-filmagenda`. The slug follows the same rule as the illustration names.

## Technique pages

Every tech tag on a card and in the details links to a small English page about that technique: what it is, its pros and cons, the alternatives with when to choose them, and the projects that use it. `/tech` lists them all; `/tech.html?t=next-js` shows one.

There is one template (`dist/tech.html`, `dist/tech.js`, `dist/tech.css`); the texts are in `dist/techniques.js`. A new name in a project's `stack` needs an entry there with the same name, and an entry that no project uses any more has to go: `tests/techniques.test.mjs` checks both. The alternatives are general advice, so look at them again now and then and update `window.techniquesChecked`.

## Status page and weekly report

`/status` compares what each app runs live with GitHub: live commit, `main`, commits not yet live, `staging` and open PR counts, plus the newest tag of each building block. The list lives in `status/apps.mjs`; the collector in `status/collect.mjs` serves both `/api/status` (a Vercel Function, cached ten minutes) and `npm run status` (the weekly report in Markdown).

- Live version: each app's public `/version.json` (HealthKit 0.3 schema: `schema`, `app`, `version`, `commit`, …). This site writes its own at build time (`scripts/write-version.mjs`). Vercel apps without the file fall back to the latest successful GitHub Production deployment. ChatGPT Sites apps stay "unknown" until they publish `/version.json`.
- GitHub: `STATUS_GITHUB_TOKEN`, a fine-grained read-only token (Contents, Pull requests, Deployments) for the `sjoerdvanloon` repositories. Without it, private repositories cannot be read. See Settings below for where it lives.
- The output is public, so it holds counts and commit ids only: no PR titles, bodies or authors.

## Settings

Every setting the site reads is listed in `settings.json` and, without a value, in `.env.example` (written by `npm run settings:example`). The values live in Infisical only: project `appcollection` on https://eu.infisical.com (`.infisical.yaml`), environment `prod`. The code reads `process.env` and nothing else, so there is no Infisical SDK in it.

| Setting | Needed | What it is |
| --- | --- | --- |
| `STATUS_GITHUB_TOKEN` | optional, secret | Read-only GitHub token for `/status` and the weekly report |

- `npm run settings:check` checks this environment; the build runs it too. A missing required setting stops the build by name; a missing optional one is a warning in the build log.
- `npm run online:check` runs the same check against the values in Infisical.
- `npm run online:status` writes the weekly report with the token from Infisical.

Getting a value to Vercel: the Infisical secret sync `vercel-appcollectionv1-prod` copies environment `prod` (path `/`) to the Vercel project `appcollectionv1`, Production. Auto-sync is on, and the sync never deletes a name in Vercel.

1. Add or change the value in Infisical (project `appcollection`, environment `prod`). Never change it in the Vercel dashboard: the next sync overwrites it.
2. Check the sync under Integrations, Secret Syncs; "Trigger Sync" runs it by hand.
3. A new value for a name the site already has works after a redeploy of production (Vercel, Deployments, the newest production deployment, Redeploy). A changed permission on the same GitHub token needs nothing: `/status` follows within ten minutes.

There is one writer, the sync: the repo has no command that copies settings to Vercel. Removing a name is done in both places, because the sync does not delete.
