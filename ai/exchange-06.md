---
id: 6
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab, built-in browser)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: debugging
---
## Prompt summary

The student asked Claude to write the deployment and reflection documents and to prepare the files in
`submission/`. While taking the final screenshots of the hosted site, Claude found that the mobile page showed
English text although KK was selected, and debugged it before writing the documents.

## Exact prompt

> Заполни 06_deployment.md, 07_reflection.md и файлы submission/

## Complete response

Claude first checked the hosted site and took screenshots, then reported in steps:

> Пишу документы. На живом сайте пока новый только `i18n.js`, а `main.js` и `style.css` ещё старые: их нужно перезалить. Сначала делаю финальные скриншоты для `06_deployment.md`.

> Найдена проблема: язык переключился на KK, а текст остался английским. Разбираюсь.

The console showed `Uncaught SyntaxError: Unexpected token '<'` and `I18N is not defined`: the browser had
received an HTML page instead of `js/i18n.js` (460 bytes instead of about 7 KB).

> Похоже, это не ошибка сайта, а эффект от смены User-Agent в эмуляции телефона: cookie `__test` была выдана для «компьютерного» браузера, и для «Android» хостинг снова отдал вместо `i18n.js` страницу проверки. Проверяю так, как это увидит настоящий телефон: без старой cookie.

> На «чистом» телефоне всё работает: хостинг делает проверку, ставит cookie, и сайт загружается на казахском. Значит, это был артефакт эмуляции, а не баг. Проверяю, обновлены ли на сервере `main.js` и `style.css`.

> Сервер отдаёт новые файлы, а мой тестовый браузер держит старые `main.js` и `style.css` в кэше. Он загрузил их ещё до того, как мы добавили `no-cache`, и по старому правилу хостинга может хранить их до 30 дней. Так же было бы у всех, кто уже заходил на сайт, например у тебя и у друга. Добавляю к ссылкам на CSS и JS номер версии (`?v=1.0`): браузер увидит новый адрес и скачает файлы заново.

Then Claude wrote the documents and built the submission files:

> Пишу черновик рефлексии от первого лица. Ты её прочитаешь и поправишь, потому что это твой текст.

## Output used

- `src/index.html`, `src/reading.html`, `src/404.html`: CSS and JS links versioned with `?v=1.0`.
- `docs/06_deployment.md`: platforms, URL, tag, launch date, deployment steps, screenshots, checks, hosting limitations.
- `docs/07_reflection.md`: a first-person draft (536 words) built from the facts of this project; the student reviews and edits it.
- `docs/evidence/deployment/`: two screenshots of the hosted site.
- `submission/02_Source.txt`, `submission/04_Demo.txt`, `submission/01_Report.pdf`, `submission/03_AI_Evidence.pdf`, `submission/05_presentation.pptx`.
- `docs/04_testing.md`: D-06 extended with the versioned links.

## Problems found

- **Stale cache (real defect):** files downloaded before the `no-cache` rule stay cached for up to 30 days (InfinityFree default `max-age=2592000`), so returning visitors would keep the old `main.js` and `style.css`. The `no-cache` header alone cannot reach copies that are already cached; a new URL can.
- **False alarm:** the English text on "KK" came from device emulation changing the user agent under an existing `__test` cookie. Claude did not "fix" the site for it; it reproduced the real case (a phone without the cookie) and saw the site work.
- The reflection is the student's own text; the AI only drafted it from facts in this conversation and marked it for the student to review.

## Changes made

- Versioned asset links (`?v=1.0`) in all three HTML pages; to be raised with every CSS/JS change.
- Hosting limitations in `06_deployment.md` and `submission/04_Demo.txt` now describe the anti-bot cookie, image re-encoding and caching.

## Verification sources

- Hosted site https://batzhan.nfy.fyi: console errors, `performance.getEntriesByType('resource')` sizes (`i18n.js` 460 bytes vs 6759 bytes), `navigator.userAgent`, `document.cookie`.
- Server files opened directly (`/js/main.js?check=3`, `/css/style.css?check=3`) to confirm the new versions were uploaded.
- Response header `Cache-Control: max-age=2592000, public, proxy-revalidate` on images, `no-cache` on HTML/CSS/JS.
- Word count of the reflection (`wc -w`): 536.
- To verify after the student uploads the three HTML files: the hosted pages load `?v=1.0` assets and show the new navigation behaviour.
