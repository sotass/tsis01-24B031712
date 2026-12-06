---
id: 5
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab, built-in browser)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: review
---
## Prompt summary

The student asked for an agentic code review of `src/` and for `docs/05_ai_review.md` to be filled in.
Claude read every file in `src/`, proposed seven findings with evidence, applied the accepted and corrected
ones, re-tested them locally and wrote the review table.

## Exact prompt

> Сделай агентное ревью кода в src/ и заполни docs/05_ai_review.md

## Complete response

Claude read `index.html`, `reading.html`, `404.html`, `.htaccess`, `style.css`, `main.js`, `i18n.js` and `books.js`, then reported:

> Нашёл несколько реальных проблем. Перед исправлением проверяю, где используется `aria-current`.

Findings as reported to the student:

1. **R-01** Mobile links are hidden by CSS and only the JS menu can show them, so without JavaScript the sections cannot be reached. Proposed: hide them only when a `js` class is present. → accept.
2. **R-02** `aria-current="true"` should be `"location"` for in-page links. → accept.
3. **R-03** `var t` in `renderBooks()` shadows the translation function `t()`. → accept, rename.
4. **R-04** After Send the page always says "Opening your email app…", even if no email app exists. Proposed: show the email address as text. → corrected: the address must stay off the page (privacy plan); the message now explains what to do and points to LinkedIn.
5. **R-05** Book `<li>` items are focusable without an action; proposed removing `tabindex`. → reject: keyboard focus is required by AC-16.
6. **R-06** Language flash before `main.js` runs; proposed an inline script in `<head>`. → reject: CSP `script-src 'self'` would need `'unsafe-inline'`.
7. **R-07** InfinityFree's anti-bot check blocks non-JS clients; another host would avoid it. → reject: InfinityFree is required; documented as a limitation.

After the changes:

> Исправления работают и локально проверены. Пишу `05_ai_review.md`.

Local verification results reported: at 375 px with JS the nav is hidden and the menu opens; with the `js` class
removed the nav is visible and the menu button hidden; desktop nav unchanged; `aria-current="location"` set on the
visible section's link; Reading page renders 17 titles and 17 covers with no console errors; translation key
parity `true`; `node --check src/js/main.js` passes.

## Output used

- `src/css/style.css`, `src/js/main.js`, `src/js/i18n.js` changed for R-01 to R-04.
- `docs/05_ai_review.md` with the context, decision process and the seven findings.
- `submission.json`: the hosting limitation now names the anti-bot cookie and redirect (R-07).

## Problems found

- The first proposal for R-04 (print the email address) would have broken the student's own privacy decision; the AI had to be corrected against `docs/02_content_privacy.md`.
- The AI's suggestions R-05 and R-06 were generic best-practice advice that conflicted with project requirements (AC-16, the CSP); they were rejected.
- While testing, the preview tool kept starting an old server configuration from the previous folder (port 8765, 404 on every page). Claude started its own `python -m http.server 8766 --directory src` instead.

## Changes made

- R-01: `.js .nav { display: none }`, `.js .nav-open .nav { display: block }`, `html:not(.js) .menu-btn { display: none }`, desktop rule `.nav, .js .nav { display: block }`; `main.js` adds the `js` class at start.
- R-02: `aria-current="location"` in `initActiveNav()` and in the CSS selectors.
- R-03: `artTitle` / `artAuthor` instead of `t` / `a` in `renderBooks()`.
- R-04: new `form.ok` text in en, ru, kk.

## Verification sources

- Local site `http://127.0.0.1:8766/` (desktop 1366 px, mobile 375 px), computed styles and attributes read in the browser.
- `node --check src/js/main.js`; translation key parity with Node.js.
- WAI-ARIA 1.2, `aria-current` values (`page`, `step`, `location`, `date`, `time`, `true`).
- Earlier evidence: docs/tests.csv T-17 (keyboard focus on books), Lighthouse 99/100/100/100.
- To do by the student: re-upload `css/style.css`, `js/main.js`, `js/i18n.js` and re-check the hosted site.
