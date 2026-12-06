# TSIS #01 personal website

## Student

- Alisher Batzhan, student ID 24B031712
- KBTU, School of Information Technology and Engineering, Information Systems, 3rd year
- Group: Thu, 14 - 17

## Links

- Website: https://24b031712.freedev.app (to be confirmed after deployment, see [docs/06_deployment.md](docs/06_deployment.md))
- Repository: https://github.com/sotass/tsis01-24B031712
- Release: tag `v1.0`

## Scope

A trilingual (Kazakh, Russian, English) personal website. It has one main page with eight sections
(intro, education, subjects, activities, projects, plans, contact, privacy), a Reading page and a 404 page.
It is plain HTML, CSS and JavaScript with no build step and no dependencies, and it is hosted on InfinityFree over HTTPS.
There is no login, database or server-side code.
Full requirements: [docs/requirements.csv](docs/requirements.csv) and [docs/01_requirements.md](docs/01_requirements.md).

## How to run

Locally, serve the `src/` folder with any static server, for example:

```
python -m http.server 8000 --directory src
```

Then open http://localhost:8000. Opening `src/index.html` directly also works, except the 404 page, which uses root-relative paths.

To deploy, upload the **contents** of `src/` (including `.htaccess`) into `htdocs/` with the InfinityFree File Manager or FTP.

## Repository map

```
README.md            this file
AGENTS.md            instructions for AI coding agents
LICENSES.md          sources and licenses of all reused items
submission.json      submission metadata
src/                 website files, uploaded as-is to htdocs
  index.html         main page (8 sections)
  reading.html       reading list
  404.html           custom error page
  .htaccess          HTTPS redirect, 404 page, security headers
  css/style.css      all styles
  js/i18n.js         all translatable text (kk, ru, en)
  js/books.js        reading list data (title, author, source, cover)
  js/main.js         language switching, menu, form validation, reading list
  img/favicon.svg    site icon
  img/books/         17 book covers (see LICENSES.md)
docs/                engineering documentation (T1-T8), CSV, diagrams, evidence
ai/                  AI exchanges (exact prompts and complete responses)
submission/          final PDFs, presentation and text files
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
