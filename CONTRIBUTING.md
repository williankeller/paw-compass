# Contributing to PawCompass

Thanks for helping. PawCompass gives pet owners straight answers, and some of
those answers are read by someone whose dog just ate something. Accuracy comes
before everything else, so this guide is mostly about getting the facts right.

## Most contributions are JSON edits

Everything you read on the site (foods, plants, checklists, gear picks, poison
hotlines) lives in JSON files under [`content/`](content/). To add or fix
content, you edit or add JSON files. You do not need to touch any React or
TypeScript code, and every new entry gets its page, search listing, and
sitemap entry automatically.

| I want to...                       | Edit or add                                                          |
| ---------------------------------- | -------------------------------------------------------------------- |
| Fix wording on a food page         | `content/foods/<slug>/en.json`                                       |
| Fix a verdict or add a source      | `content/foods/<slug>/entry.json` (or `plants/`)                     |
| Add a new food or plant            | A new folder with `entry.json` + `en.json` ([guide](#adding-a-food)) |
| Change a checklist item            | `content/checklists/<slug>/en.json` (keep the item id)               |
| Add or fix a gear pick or buy link | `content/gear/<slug>/entry.json` and `en.json`                       |
| Translate an entry                 | A new `<locale>.json` next to `en.json` ([soon](#translations))      |

You can do all of this in the GitHub web editor: open the file, click the
pencil icon, and GitHub opens a pull request for you. CI then checks your
JSON and tells you exactly which file and field is wrong, if any. For bigger
changes, or to preview pages, use the [development setup](#development-setup).

## Ways to help

- **Report wrong safety information.** Use the
  [safety report form](https://github.com/williankeller/paw-compass/issues/new?template=incorrect-safety-info.yml).
  These are reviewed first.
- **Add a food or plant**, or backfill sources on an existing one (see below).
- **Fix a bug or improve a tool.** Open an issue first for anything bigger than
  a small fix, so we can agree on the approach.
- **Translations** are coming soon. The content format is already set up for
  them (see [Translations](#translations)).

## Development setup

You need Node.js 24 (see `.nvmrc`).

```bash
git clone https://github.com/williankeller/paw-compass.git
cd paw-compass
npm install
npm run dev       # http://localhost:3000
```

No database, API keys, or `.env` file are needed. Before opening a pull
request, run:

```bash
npm run check     # lint, typecheck, tests, formatting
npm run build     # optional, CI runs it too
```

`npm run format` fixes formatting for you.

## Safety content rules

These apply to every food, plant, and checklist change. Pull requests that
skip them will not be merged.

1. **Check every verdict against trusted sources:**
   - [ASPCA Animal Poison Control](https://www.aspca.org/pet-care/animal-poison-control)
     (including the toxic and non-toxic plant lists)
   - [Merck Veterinary Manual](https://www.merckvetmanual.com/)
   - [Pet Poison Helpline](https://www.petpoisonhelpline.com/)
   - Peer-reviewed veterinary literature, for anything the above do not cover
2. **The stricter verdict wins.** If sources disagree, or the evidence for one
   species is thin, use the more cautious rating and say why in the note.
3. **Never invent facts.** No made-up doses, statistics, studies, or
   testimonials. If you cannot find a source, leave it out.
4. **List your sources** in the entry's `sources` field. New entries must have
   at least one. Many existing entries were checked before this field existed
   and are being backfilled; adding sources to them is a welcome contribution.
5. **Write plainly.** Short sentences, no jargon without an explanation, no
   hype. Do not use em or en dashes; use a comma, a colon, parentheses, or a
   plain hyphen. The tests enforce the dash rule for content files.

Every food and plant page shows the vet disclaimer and poison hotlines
automatically, so you do not need to add them.

## How content is organized

All content lives in `content/` as JSON. Each entry is a folder, and each
folder becomes a page automatically:

```
content/
  foods/<slug>/       ->  /foods/<slug>
  plants/<slug>/      ->  /plants/<slug>
  checklists/<slug>/  ->  /guides/new-puppy-checklist, /guides/new-kitten-checklist
  gear/<slug>/        ->  /gear/<slug>
  hotlines.json       ->  poison-control numbers, by country
```

Every entry folder has two kinds of files:

| File         | Holds                                                                    | Translated? |
| ------------ | ------------------------------------------------------------------------ | ----------- |
| `entry.json` | Facts that are the same in every language: verdicts, ids, links, sources | No          |
| `en.json`    | The English text: names, notes, symptoms, labels                         | Yes         |

Verdicts only exist in `entry.json`. That way a translation can never change
whether something is safe.

The schemas in [`src/lib/content/schemas.ts`](src/lib/content/schemas.ts)
define every allowed field. Unknown or misspelled fields are rejected, and the
error message names the file and field.

### Adding a food

The example below uses a placeholder food called `pistachios`. Replace every
value with what your sources say.

1. Pick a slug: lowercase, words separated by hyphens (`pistachios`). The
   slug becomes the URL, so do not change it later.
2. Create `content/foods/pistachios/entry.json`:

   ```json
   {
     "verdict": { "dog": "caution", "cat": "caution" },
     "sources": [
       {
         "name": "Title of the page you checked",
         "url": "https://www.example.org/the-page-you-checked"
       }
     ]
   }
   ```

   `verdict` is one of `"safe"`, `"caution"`, or `"danger"` for each species.
   Optional fields:
   - `emergencyHref`: an internal link to a "my pet just ate this" page.
   - `related`: slugs of other foods to link from the page, like
     `["almonds", "macadamia-nuts"]`.
   - `reviewed`: the date you checked the facts against the sources, as
     `"YYYY-MM-DD"`. It is shown on the page.

3. Create `content/foods/pistachios/en.json`:

   ```json
   {
     "name": "Pistachios",
     "note": {
       "dog": "One sentence: the verdict in plain words.",
       "cat": "One sentence for cats."
     },
     "symptoms": ["Symptom one", "Symptom two"],
     "detail": "Two or three sentences: why it is (or is not) a problem and what to do."
   }
   ```

   Optional: `short`, a shorter name for chips and lists.

   Pages with more depth help readers and search engines most. These optional
   fields each render as their own section (see `content/foods/grapes/en.json`
   for a full example):

   | Field      | Shape                  | Section                                           |
   | ---------- | ---------------------- | ------------------------------------------------- |
   | `amount`   | text                   | How much is too much (doses from sources)         |
   | `timeline` | text                   | When signs show up                                |
   | `whatToDo` | list of steps          | What to do if your pet ate it                     |
   | `serving`  | list of tips           | How to share it safely (safe or caution)          |
   | `faq`      | list of `{ "q", "a" }` | Common questions, also sent to search as FAQ data |

   Every number in these sections must come from one of the entry's `sources`.

4. Run `npm run dev` and open `/foods/pistachios`, then `npm run check`.

Plants work the same way in `content/plants/`. Instead of `short`, plants have
an optional `aka` field for other common names, which the search also matches.

### Checklists

Checklist progress is saved in the visitor's browser by item id. **Never
rename or reuse an item id** once it has shipped, or returning visitors lose
their progress. To reword an item, change its text in `en.json` and keep the
id. To add an item, add its id to a section in `entry.json` and its text under
`items` in `en.json`.

### Gear picks

Gear picks describe a kind of product and why it is worth having, not a
review of one brand. A `buy` link must be a real product page you have
checked. Do not add placeholder or guessed links: a pick with no `buy` field
simply shows no button. The site may earn an affiliate commission on these
links.

### Poison hotlines

Hotlines depend on the visitor's country, not their language, so
`hotlines.json` is keyed by country code. Only add a number you have checked
against the hotline's official website, and put that page in `source`.

## Translations

PawCompass is available in English and Brazilian Portuguese (`pt-BR`).
English keeps the plain URLs (`/foods/chocolate`), and every other language
gets a prefix (`/pt-br/foods/chocolate`). Visitors are sent to their
browser's language automatically, and the footer switcher lets them change
it (the choice is remembered in a cookie).

There are two kinds of text to translate:

| What                                                    | Where                                                          |
| ------------------------------------------------------- | -------------------------------------------------------------- |
| Interface text (menus, buttons, page copy, calculators) | `content/ui/<locale>.json`                                     |
| Content entries (foods, plants, checklists, gear)       | `content/<collection>/<slug>/<locale>.json`, next to `en.json` |

Rules for translators:

- **Never change a verdict.** Verdicts live only in `entry.json`; translation
  files hold text. Translate meaning exactly, without softening or
  strengthening a warning.
- **Keep every `{placeholder}`** (like `{name}`) exactly as it is. The tests
  check this.
- **Check names locally.** Use the names owners in that country actually
  search for, especially for plants. A plant translation may add an `aka`
  field with local names, even when English has none.
- **Hotlines depend on the country, not the language.** Do not add a poison
  hotline number unless you have checked it on the official website (see
  [Poison hotlines](#poison-hotlines)).
- An entry without a translation falls back to English, so you can translate
  a few entries at a time.

`npm test` checks that every `content/ui/<locale>.json` has exactly the
English keys and placeholders, and that every content translation has the
same fields and ids as its `en.json`.

### Adding a new language

1. Add the locale to `LOCALES` and `LOCALE_INFO` in
   [`src/lib/i18n.ts`](src/lib/i18n.ts) (URL segment, label, flag). Add a flag
   to [`src/components/Flag.tsx`](src/components/Flag.tsx) if needed.
2. Copy `content/ui/en.json` to `content/ui/<locale>.json`, translate it, and
   register it in [`src/lib/messages.ts`](src/lib/messages.ts).
3. Map the browser language to it in `negotiateLocale` (same file as step 1)
   and add a test case in `src/lib/i18n.test.ts`.
4. Translate content entries as `<locale>.json` files.

Please open an issue first so we can coordinate a new language.

## Code

- TypeScript, React 19, and Next.js 16 (App Router). Read `README.md` for the
  project layout.
- Logic such as calculators lives in `src/lib/` and is unit tested next to the
  code (`*.test.ts`). Add or update tests when you change a calculation.
- Keep components small, and keep client components (`"use client"`) for
  things that need the browser.
- Styling currently comes from a legacy Bootstrap bundle plus
  `public/css/custom.css`. Replacing it is planned, so please do not add new
  styling systems in unrelated pull requests.

## Pull requests

- Keep each pull request focused on one change.
- Fill in the checklist in the pull request template.
- Write commit messages in the imperative ("Add pistachios"), with a short
  explanation in the body when the reason is not obvious.

By contributing, you agree that your code is licensed under the MIT License
and your content under CC BY 4.0, matching the rest of the project.
