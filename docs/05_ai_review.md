# AI workflow and agentic review

## Context given to the agent

- **Agent:** Claude Code (Claude Opus 5.5, `claude-opus-5-5`) in the Claude desktop app, with file access to the
  repository and a built-in browser. Date: 2026-12-06.
- **Prompt (student, exact):** «Сделай агентное ревью кода в src/ и заполни docs/05_ai_review.md»
  (see [../ai/exchange-05.md](../ai/exchange-05.md)).
- **Files the agent read:** `src/index.html`, `src/reading.html`, `src/404.html`, `src/.htaccess`,
  `src/css/style.css`, `src/js/main.js`, `src/js/i18n.js`, `src/js/books.js`.
- **Rules it had to follow:** `AGENTS.md` (plain HTML/CSS/ES5, all text in `i18n.js`, required `data-testid` and
  `data-section` markers, no dependencies, the agent never commits), the acceptance criteria in
  `docs/requirements.csv`, and the test results in `docs/tests.csv` (all passing before the review).
- **What it was asked to look for:** correctness, accessibility, security/privacy, robustness without JavaScript,
  maintainability. Each suggestion was checked in the browser before a decision.

## How decisions were made

The agent proposed each finding with the evidence (file and line, or a browser check) and a proposed decision:
**accept** (apply as proposed), **correct** (apply in a changed form) or **reject** (no change, with a reason).
The student reviewed the table and confirmed or changed each decision before the release.
After the changes the agent re-ran the affected checks locally (`python -m http.server --directory src`,
desktop 1366 px and mobile 375 px), checked translation key parity with Node.js and `node --check src/js/main.js`.
Accepted changes are deployed by re-uploading the changed files to InfinityFree.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | **Mobile navigation needs JavaScript.** Below 900 px `.nav` was always `display: none` and only the JS menu button could open it, so without JavaScript the section links were unreachable. Hide the links only when JS runs: `main.js` adds a `js` class to `<html>`; CSS hides `.nav` with `.js .nav` and hides the menu button when there is no `js` class. | **Accepted** | Progressive enhancement: content and navigation must work without scripts (NFR-02, NFR-08). The change is small and does not affect the `data-testid="menu"` behaviour. | `src/css/style.css` (`.nav`, `.js .nav`, `html:not(.js) .menu-btn`, 900 px rule), `src/js/main.js` (start block). Verified at 375 px: with `js` → nav hidden, menu shown, opens on tap; without `js` → nav visible, menu hidden; desktop nav unchanged; no horizontal scroll. Commit "Apply agentic review fixes" |
| R-02 | **Wrong `aria-current` value.** The active section link got `aria-current="true"`. For a link to a part of the current page the value should be `"location"`. | **Accepted** | Screen readers announce "current location" instead of a generic "current"; matches WAI-ARIA 1.2 (NFR-03). | `src/js/main.js` `initActiveNav()`, CSS selectors `.nav a[aria-current="location"]`. Verified: the link of the visible section gets `aria-current="location"` and the ● marker still shows. Same commit |
| R-03 | **Variable shadows the translation helper.** In `renderBooks()` the typographic cover used `var t` and `var a`; `t` hides the module function `t(key)` inside that callback. | **Accepted** | Not a visible bug today, but a trap: any later call of `t("…")` in that callback would fail. Renamed to `artTitle` / `artAuthor` (NFR-07). | `src/js/main.js` `renderBooks()`. `node --check` passes; Reading page renders 17 titles and 17 covers with no console errors. Same commit |
| R-04 | **Contact form has no fallback.** After Send the page says "Opening your email app…" even when the device has no email app, and the visitor is stuck. The agent proposed to show the contact email address as plain text as a fallback. | **Corrected** | The fallback is needed, but printing the address on the page conflicts with the privacy plan (address only in the `mailto:` link, to reduce spam; see 02_content_privacy.md). Corrected version: the status message explains that if nothing opens, no email app is set up, and points to LinkedIn, which is already public. | `src/js/i18n.js` key `form.ok` in en/ru/kk. Translation key parity check: `true`. AC-10/AC-11 behaviour unchanged. Same commit |
| R-05 | **Book titles are focusable `<li>` elements** (`tabindex="0"`) without an action; the agent noted that focusable non-interactive elements can confuse keyboard users and suggested removing `tabindex`. | **Rejected** | Focus is what lets keyboard users highlight a cover (AC-16, tested in T-17); removing it would make the feature mouse-only. Each item is announced with its title and author, Lighthouse Accessibility is 100, and the order follows the list. | `src/js/main.js` `renderBooks()`; docs/tests.csv T-17; Lighthouse screenshot `docs/evidence/testing/T22_lighthouse_incognito_99.png` |
| R-06 | **Language flashes on load.** The HTML is English, so a visitor who chose KK or RU sees English for a moment before `main.js` runs. The agent suggested a small inline script in `<head>` that sets the language before the first paint. | **Rejected** | The CSP allows scripts only from the site itself (`script-src 'self'`); an inline script would need `'unsafe-inline'`, which weakens XSS protection. The flash is short (the page is about 16 KB) and is the accepted trade-off of DD-02 in 03_design.md. | `src/*.html` CSP meta tag; `docs/03_design.md` DD-02 |
| R-07 | **Hosting anti-bot check.** InfinityFree answers the first request with a JavaScript check that sets the `__test` cookie and redirects (`?i=1`). Tools that do not run JavaScript (curl, simple crawlers) never see the site, and Lighthouse warns about the redirect. The agent noted that another host would remove it. | **Rejected** | The assignment requires InfinityFree, and the check cannot be turned off on the free plan. Browsers and browser-based checkers (Playwright, Lighthouse) pass it. Documented as a known limitation and in the privacy text. | `curl https://batzhan.nfy.fyi/` → no response (status 000) while browsers load the site; docs/04_testing.md D-03, D-07; `submission.json` known_limitations |

**Summary:** 3 accepted (R-01, R-02, R-03), 1 corrected (R-04), 3 rejected (R-05, R-06, R-07).

## What the review did not find

- No secrets or private data in `src/` besides the contact email, which the student chose to publish through the form (documented).
- No external scripts, styles, fonts or images; all external links use `https`, `target="_blank"` and `rel="noopener noreferrer"`.
- No use of `innerHTML` with data; all text is set with `textContent`, so translations and book titles cannot inject markup.
