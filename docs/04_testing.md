# Testing, security and quality

All tests ran on **2026-12-06** against the hosted site **https://batzhan.nfy.fyi**. They were run by
Claude Code in its built-in Chromium browser (desktop 1366×800 and mobile emulation 375×812), at the
student's request. The full list is in [tests.csv](tests.csv) (23 tests, every AC-01 to AC-16 covered).
Screenshots are in [evidence/testing/](evidence/testing/).

| Result | Count |
| --- | --- |
| PASS | 22 (one borderline: T-21) |
| FAIL | 1 (T-13: the privacy text was wrong; fixed in D-03 and D-06, then re-tested as T-23, PASS) |
| not run | 0 |

## Automated checks

Scripted checks in the browser console of the hosted site (the scripts are summarised in each test row):

- **Translations:** every `[data-i18n]` element compared with `I18N.kk`; 0 mismatches. All three languages have the same 91 keys (T-01, T-19).
- **Language state:** `<html lang>`, `document.title`, meta description and `localStorage` checked after switching and after reload (T-01 to T-04).
- **Markers for the checker:** `data-testid` lang-kk/ru/en and menu present; `data-section` = intro, education, subjects, activities, projects, plans, contact, privacy.
- **Layout:** `scrollWidth` = `innerWidth` (375) on index, reading, 404 and a nested 404 URL (T-08).
- **Links:** all 6 external links use https, `target="_blank"` and `rel="noopener noreferrer"` (T-07).
- **Images:** 17/17 covers load and have alt text (T-15).
- **Contrast:** WCAG ratios computed for every theme colour; the lowest is 5.6:1 (T-20).
- **Transport and headers:** HTTP → HTTPS redirect, no `http://` resources, security headers from `.htaccess` (T-18).
- **Weight:** Performance API transfer sizes (T-21).

**Lighthouse (T-22)** was run by the student in Chrome DevTools (Mobile), because the PageSpeed Insights API
returned "quota exceeded" for Claude. Final result in an Incognito window: **Performance 99, Accessibility 100,
Best Practices 100, SEO 100**. The first three runs in a normal window scored 65, 67 and 63; see D-07.

## Manual user testing

Done in the browser by Claude Code with real mouse clicks and key presses (not only scripts):

- keyboard: Tab from the top of the page shows the skip link first; focus outline visible on the language buttons and book titles (T-14, T-17);
- mobile menu opened by tapping, closed after choosing "Plans" and with Escape (T-09);
- hover over book titles on the Reading page (T-17);
- 404 page opened by typing wrong URLs (T-16).

**By the student, on a real device:** filled the contact form and pressed Send; the email app opened with
the message prefilled (T-12, AC-11).

**By another person (a friend of the student), 2026-12-06:** looked through the hosted site and said it
works well ("хорошо"). No problems were reported. This feedback is short; it is recorded as given, not expanded.

## Defects and corrections

| ID | Found | Defect | Fix | Status |
| --- | --- | --- | --- | --- |
| D-01 | 2026-12-06, local test of v2 at 375 px | The role text next to the name was squeezed into several lines on phones | `.topbar__role` hidden below 560 px | Fixed, verified by T-08 |
| D-02 | 2026-12-06, local review | "KBTU" in the intro stayed in English in kk/ru | New key `education.kbtu.short` (KBTU / КБТУ / ҚБТУ) | Fixed, verified by T-01 |
| D-03 | 2026-12-06, **hosted site** (T-13) | The privacy text said "uses no cookies", but InfinityFree's anti-bot system sets a `__test` cookie on every visitor | Privacy text corrected in kk/ru/en: no analytics, trackers or advertising cookies; the hosting sets one technical `__test` cookie without personal data | Fixed in the repository; must be re-uploaded (`index.html`, `js/i18n.js`) and re-checked |
| D-04 | 2026-12-06, hosted site (T-21) | The InfinityFree File Manager re-encodes uploaded JPEGs with GD ("CREATOR: gd-jpeg"), making covers ≈1.6× larger (591 KB → ≈990 KB); the Reading page is just under the 1 MB budget | Known hosting limitation. Covers are lazy-loaded. Uploading `img/books` over FTP keeps the original files | Open (documented) |
| D-05 | 2026-12-06, local test of the new top bar | The Russian role «Студент «Информационных систем»» was cut with an ellipsis in a 17 rem column | Column widened to 20 rem; all three languages checked for overflow at 1380 and 960 px | Fixed |
| D-06 | 2026-12-06, re-check of D-03 on the hosted site | After the student re-uploaded `index.html` and `js/i18n.js`, the browser still showed the old privacy text: the new file was on the server (checked with `?v=fix1`), but the browser used its cached copy (`transferSize` 0) | `.htaccess` sends `Cache-Control: no-cache` for `.html`, `.css` and `.js`, so browsers re-check them on every visit (images stay cached). Later (during deployment checks) the old `main.js` and `style.css` were still cached from before this header (30-day `max-age`), so the CSS and JS links now carry a version (`?v=1.0`) to force a fresh download | Fixed; header verified on the hosted site; versioned links to be re-checked after upload |
| D-07 | 2026-12-06, Lighthouse runs by the student (T-22) | Performance 63–67 with TBT 2000 ms and "1049 KiB unused JavaScript", although the site's own JavaScript is about 11 KB | Cause: browser extensions in the normal Chrome profile inject scripts, and InfinityFree's anti-bot check redirects every Lighthouse run (`?i=1`, `?i=2`). Re-run in Incognito without extensions: 99. No code change | Closed (test environment, not a site defect); the hosting redirect stays as a known limitation |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** the hosted site redirects HTTP to HTTPS (`.htaccess`, also respects `X-Forwarded-Proto`); every asset and external link is HTTPS; CSP meta tag limits scripts, styles and images to the site itself (T-18).
- **Input validation:** name, email and message are validated in the browser, trimmed, length-limited (80/120/1000) and the error messages follow the current language (T-10, T-11). Nothing is sent to a server; the form only builds a `mailto:` link, so there is no server-side input to attack.
- **Secrets:** no passwords, API keys or tokens in the repository. The InfinityFree account password is stored only by the student. `.gitignore` excludes editor and agent folders.
- **Authentication:** none; the site has no login or admin area (`has_auth: false`).
- **Failure handling:** unknown URLs return HTTP 404 with the custom page, also on nested paths (T-16). Without JavaScript the English text is shown. If `localStorage` is blocked, the site still works in English. Directory listing is disabled (`Options -Indexes`).
- **Backup:** the public GitHub repository is the source of truth; `htdocs` on InfinityFree is a copy of `src/` and can be restored from the tag `v1.0`.
