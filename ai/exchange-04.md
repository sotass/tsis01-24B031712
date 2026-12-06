---
id: 4
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab, built-in browser)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: debugging
---
## Prompt summary

After deploying the site to InfinityFree, the student asked Claude to test the hosted site against every
acceptance criterion and to fill `docs/tests.csv` and `docs/04_testing.md`. Testing on the real host found
a privacy defect (a hosting cookie contradicted the privacy statement) and a hosting side effect on image size.

## Exact prompt

> Протестируй сайт https://batzhan.nfy.fyi по всем acceptance criteria из docs/requirements.csv и заполни docs/tests.csv и docs/04_testing.md

## Complete response

Claude read `docs/requirements.csv` (AC-01 to AC-16) and ran the tests in its built-in browser on
https://batzhan.nfy.fyi, at 1366×800 and 375×812, with console scripts plus real clicks, Tab, Escape and hover.
Progress messages during the run:

> Казахский перевод полный: остались только названия брендов GitHub и LinkedIn. Проверяю перезагрузку, переключение языка внутри раздела и заголовок вкладки.

> Позиция прокрутки сохраняется. Раздел смещается на 34px, потому что русский текст над ним длиннее английского, но остаётся на экране.

> **Нашёл настоящий дефект.** InfinityFree ставит свою техническую cookie `__test` (защита от ботов), а в разделе «Конфиденциальность» написано, что cookies нет. Исправлю после тестов.

> Программный `focus()` не подсветил обложку. Проверяю настоящим Tab и наведением мыши, чтобы понять, это дефект или особенность теста.

(Result: with a real Tab key and real hover the title and cover were highlighted. The scripted `focus()`
did not fire because the test page itself did not have window focus, so this was a test artefact, not a defect.)

> Квота PageSpeed исчерпана, а Lighthouse здесь не установлен. Lighthouse ты запустишь в Chrome DevTools…

> Нашёл вторую особенность хостинга: файловый менеджер InfinityFree перекодирует загруженные JPEG (в файлах пометка `gd-jpeg`), и обложки стали примерно в 1,6 раза тяжелее. Страница Reading весит около 993 КБ, это впритык к лимиту 1 МБ.

Final summary given to the student: 22 tests, 18 pass (one borderline), 1 fail fixed in the code (D-03),
2 not run (AC-11 needs a real email app; Lighthouse needs DevTools), and two hosting findings documented
(D-03, D-04).

## Output used

- `docs/tests.csv`: 22 rows, every acceptance criterion covered, plus NFR checks (HTTPS, headers, contrast, weight, translation keys).
- `docs/04_testing.md`: automated and manual checks, defects D-01 to D-05, security notes.
- `docs/evidence/testing/`: 6 screenshots taken during the run.
- Corrected privacy text in `src/js/i18n.js` and `src/index.html` (kk, ru, en); notes in `docs/01_requirements.md` and `docs/03_design.md`.

## Problems found

- **D-03 (privacy, real defect):** `document.cookie` on the hosted site showed `__test=…`. It is set by InfinityFree's anti-bot protection, so the statement "uses no cookies" was false on the live site. It did not show up in local testing.
- **D-04 (hosting):** files uploaded through the InfinityFree File Manager are re-encoded by GD; covers grew from 591 KB to ≈990 KB in total.
- The AI's own first scripted focus test gave a false negative. It was re-checked with real input before calling it a defect.
- Lighthouse could not be run by the AI (API quota, no local install). The AI did not invent a score. The student ran it: 65, 67 and 63 in a normal window. Claude read the metrics and diagnostics the student sent (TBT 2000 ms, "1049 KiB unused JavaScript" while the site's own JS is ~11 KB) and concluded that browser extensions and the hosting redirect caused it. Re-run in Incognito: Performance 99, Accessibility 100, Best Practices 100, SEO 100 (D-07).

## Changes made

- Privacy statement rewritten in three languages: no analytics, trackers or advertising cookies; the free hosting sets one technical `__test` cookie without personal data.
- Requirements and design docs updated to say the same.
- No change for D-04 yet: documented with a workaround (upload covers over FTP).
- Follow-up in the same session: the student re-uploaded the two files and said so. Claude re-checked: the server had the new file, but the browser kept the old cached one (D-06). Claude added `Cache-Control: no-cache` for HTML, CSS and JS to `src/.htaccess`.

## Verification sources

- Hosted site https://batzhan.nfy.fyi, checked on 2026-12-06 (HTTP status codes, response headers, `document.cookie`, Performance API).
- Served cover file header `FF D8 … CREATOR: gd-jpeg` compared with the repository file sizes (`ls -l src/img/books`).
- Translation key parity checked with Node.js against `src/js/i18n.js`.
- WCAG 2.x contrast formula (relative luminance) computed in Python for every theme colour.
- Verified by the student: AC-11 on a real device (email app opened with the message), Lighthouse in Chrome DevTools (screenshots in `docs/evidence/testing/`).
