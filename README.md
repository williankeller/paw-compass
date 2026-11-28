# PawCompass

**Straight answers for pet owners.** Can my dog eat grapes? Is this plant
safe for my cat? How old is my dog in human years? PawCompass answers these
quickly, checked against veterinary sources, with no account and no noise.

Live at **[pawcompass.com](https://pawcompass.com)**.

[![CI](https://github.com/williankeller/paw-compass/actions/workflows/ci.yml/badge.svg)](https://github.com/williankeller/paw-compass/actions/workflows/ci.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](content/LICENSE.md)

## What's inside

| Feature                                                            | Where                                                                                                |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Food safety lookup for dogs and cats                               | [`/foods`](https://pawcompass.com/foods)                                                             |
| Toxic plants lookup                                                | [`/plants`](https://pawcompass.com/plants)                                                           |
| Chocolate toxicity calculator, plus a "my dog ate chocolate" guide | [`/tools/chocolate-toxicity-calculator`](https://pawcompass.com/tools/chocolate-toxicity-calculator) |
| Pet age calculator (size-adjusted)                                 | [`/tools/pet-age-calculator`](https://pawcompass.com/tools/pet-age-calculator)                       |
| Daily food portion calculator                                      | [`/tools/food-portion-calculator`](https://pawcompass.com/tools/food-portion-calculator)             |
| Puppy and kitten vaccine timeline                                  | [`/tools/vaccine-timeline`](https://pawcompass.com/tools/vaccine-timeline)                           |
| New puppy and new kitten checklists                                | [`/guides`](https://pawcompass.com/guides)                                                           |
| Gear picks by category                                             | [`/gear`](https://pawcompass.com/gear)                                                               |
| Pet profiles, saved only in your browser                           | [`/my-pets`](https://pawcompass.com/my-pets)                                                         |

## Principles

- **Accuracy first.** Every verdict is checked against the ASPCA, the Merck
  Veterinary Manual, and Pet Poison Helpline. When sources disagree, the
  stricter verdict wins. Every safety page shows the vet disclaimer and poison
  hotline numbers.
- **Evergreen.** Facts that stay true for years, and calculators that are pure
  math. Nothing that needs constant upkeep to stay correct.
- **Private by default.** No accounts and no database. Pet profiles and
  checklist progress stay in the visitor's `localStorage`.
- **Easy to contribute to.** Content is plain JSON. Adding a food is two small
  files and no code.

## Quick start

Requires Node.js 24 (see [`.nvmrc`](.nvmrc)).

```bash
git clone https://github.com/williankeller/paw-compass.git
cd paw-compass
npm install
npm run dev
```

Open http://localhost:3000. No database, API keys, or `.env` file needed.
[`.env.example`](.env.example) lists the optional settings.

| Command             | What it does                                                                   |
| ------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`       | Start the dev server. Edits to `content/` show up on refresh.                  |
| `npm run build`     | Production build (validates all content).                                      |
| `npm start`         | Serve the production build.                                                    |
| `npm test`          | Unit tests and content checks (Vitest).                                        |
| `npm run lint`      | ESLint.                                                                        |
| `npm run typecheck` | TypeScript, no emit.                                                           |
| `npm run format`    | Format everything with Prettier.                                               |
| `npm run check`     | Lint, typecheck, test, and format check together. CI runs this plus the build. |

## Project layout

```
content/                 All site content as JSON (CC BY 4.0)
  foods/<slug>/          One folder per food: entry.json (facts) + en.json (text)
  plants/<slug>/         Same shape, one folder per plant
  checklists/<slug>/     New puppy and new kitten checklists
  gear/<slug>/           Gear picks by category
  ui/<locale>.json       Interface text (menus, buttons, page copy) per language
  hotlines.json          Poison-control numbers, by country
src/
  app/                   Next.js App Router pages and routes
  components/            React components (calculators, safety panels, layout)
  lib/
    content/             Zod schemas and the JSON loader
    foods.ts, plants.ts  Typed access to content (getFoods, getPlant, ...)
    chocolate.ts, ...    Calculator math, unit tested next to the code
tests/                   Content checks that run in CI
public/                  Static assets and the (legacy) CSS bundle
```

### How content works

Each entry folder becomes a statically generated page. Facts that do not
change between languages (verdicts, ids, links, sources) live in
`entry.json`. Text lives in `en.json`. The split is deliberate: a translation
can change words, never a verdict.

Every file is validated against the schemas in
[`src/lib/content/schemas.ts`](src/lib/content/schemas.ts) at build time and
in the tests, so a typo fails with the file and field named instead of
shipping a broken page. See [CONTRIBUTING.md](CONTRIBUTING.md) for a
step-by-step guide to adding an entry.

### Languages

English lives at the plain URLs and Brazilian Portuguese under `/pt-br/`.
[`src/proxy.ts`](src/proxy.ts) sends visitors to their browser's language (or
the one they picked in the footer switcher, saved in a cookie), and every page
lists its translations with `hreflang` links. Pages live under
`src/app/[lang]/` and read the locale with `getI18n()`. See the
[translation guide](CONTRIBUTING.md#translations).

### Browser storage

| Key                           | Holds                                                  |
| ----------------------------- | ------------------------------------------------------ |
| `pawcompass:pets`             | Pet profiles: `[{ name, species, birthdate?, size? }]` |
| `pawcompass:checklist:<slug>` | Checked item ids for a checklist                       |
| `pawcompass-locale` (cookie)  | Language picked in the footer picker (`en`, `pt-BR`)   |

Changing these keys, or a checklist item id, resets data for returning
visitors.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) with React 19 and TypeScript
- [Zod](https://zod.dev/) for content validation
- [Vitest](https://vitest.dev/), ESLint, and Prettier
- Styling: a legacy Bootstrap 5 bundle plus `public/css/custom.css` (a
  rewrite is on the roadmap)

The app runs as a Node server (`npm run build && npm start`) behind a reverse
proxy. It is a server rather than a static export so it can detect the
visitor's language once multi-language support lands.

## Roadmap

- **More languages.** English and Brazilian Portuguese ship today. Next: more
  languages, and checked poison-hotline numbers for countries outside the US.
- **Sources on every entry.** Backfill the `sources` field on existing foods
  and plants.
- **Styling.** Replace the legacy Bootstrap bundle with a smaller, modern setup.
- **More entries.** More foods and plants, and a human-medications danger list.

## Contributing

Most contributions are JSON edits in [`content/`](content/): fix a note, add
a source, or add a new food or plant as two small JSON files. No React or
TypeScript knowledge needed, and it works from the GitHub web editor. CI
validates every file and points at the exact field if something is off.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the safety rules and a
step-by-step guide. Found something wrong on the site? Use the
[safety report form](https://github.com/williankeller/paw-compass/issues/new?template=incorrect-safety-info.yml).

## History

PawCompass started in 2023 as a Laravel pet-places directory. In September
2026 it became an answers-and-tools site, because addresses and opening hours
go stale and wrong data can hurt someone in an emergency. In November 2026 the
Laravel code was removed and the Next.js app moved to the repo root. Old
directory URLs redirect to the closest living page (see `next.config.ts`).

## License

- Code: [MIT](LICENSE)
- Content in `content/`: [CC BY 4.0](content/LICENSE.md)

PawCompass is general educational information, not veterinary advice. If your
pet may have eaten something harmful, call your vet, ASPCA Animal Poison
Control at (888) 426-4435, or Pet Poison Helpline at (855) 764-7661.
