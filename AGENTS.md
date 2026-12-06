# Agent instructions

Instructions for AI coding agents (Claude Code or others) working in this repository.

## Scope

- Personal website of Alisher Batzhan (KBTU, Information Systems) in Kazakh, Russian and English.
- Only `src/` is deployed. `docs/`, `ai/` and `submission/` are documentation.
- In scope: content, translations, layout, accessibility, the contact form (client-side only), the Reading page.
- Out of scope: login, databases, server-side code, analytics, cookies, frameworks, npm packages or a build step.
- Never invent facts about the student: no fake projects, achievements, grades or experience. Ask instead.

## Commands

| Task | Command |
| --- | --- |
| Run locally | `python -m http.server 8000 --directory src` and open http://localhost:8000 |
| Check translation keys | open the site, run in the console: `['ru','kk'].every(l => Object.keys(I18N[l]).sort()+'' === Object.keys(I18N.en).sort()+'')` (must be `true`) |
| Check horizontal scroll | at 375 px wide: `document.documentElement.scrollWidth <= innerWidth` (must be `true`) |
| Deploy | upload the contents of `src/` to `htdocs/` on InfinityFree (File Manager or FTP) |
| Release | the student creates commits, the tag `v1.0` and pushes them. **Agents do not commit, tag or push.** |

## Conventions

- Plain HTML5, CSS and ES5-compatible JavaScript. No dependencies.
- **All visible text lives in `src/js/i18n.js`.** HTML uses `data-i18n="key"` for text and
  `data-i18n-attr="attr:key;attr:key"` for attributes. The English text in the HTML is the fallback when JavaScript is off.
  Every key must exist in `en`, `ru` and `kk`.
- Required markers for the automated checker (do not remove or rename them):
  - `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on the language buttons of every page; `data-testid="menu"` on the mobile menu button;
  - `data-section` = intro, education, subjects, activities, projects, plans, contact, privacy;
  - switching the language sets `<html lang>` to kk / ru / en.
- Every page has `<meta charset="utf-8">`, a viewport meta tag, a translated `<title>` and a Content-Security-Policy meta tag.
- Every `<img>` has `alt` (empty `alt=""` only for decorative images).
- External links use `https://`, `target="_blank"` and `rel="noopener noreferrer"`.
- CSS: one file, custom properties in `:root`, mobile-first media queries (640 px, 900 px). Respect `prefers-reduced-motion`.
- Colours must keep WCAG AA contrast on the dark background.

## Acceptance criteria

The change is done when:

- every acceptance criterion in `docs/requirements.csv` still passes (see `docs/tests.csv`);
- the translation-key check returns `true` and no text is left untranslated;
- there is no horizontal scrolling at 375 px;
- the browser console shows no errors;
- no `http://` resources, secrets or private data are added;
- the docs (`docs/*.md`, CSV) are updated if behaviour changed.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
