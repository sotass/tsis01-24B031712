---
id: 2
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: implementation
---
## Prompt summary

The student gave their personal data and asked Claude to build the whole project first; commits come later.
Claude filled the content block of the initial prompt (`docs/evidence/initial_prompt.md`) and generated the first version of the website from it.

## Exact prompt

> ок но давай сначало полный проект сделаем а потом по частям сделаю коммить в вс код
> Интро (1–2 предложения о себе): не знаю что написать сам напиши
> КБТУ: факультет/школа, специальность, курс: ШИТИ, ИС 3
> Школа: название, город, годы: номер 13 средняя школа до 24го года
> Пройденные предметы (5–8, с коротким описанием):
> Хобби: бег и чтение книги и калистеника
> Достижения: а это обязательно?
> Внеучебное (клубы, волонтёрство, ивенты): нет
> Проекты (название, описание, ссылка если есть): нет
> Планы (учёба, карьера): Software Engineer
> Контакты (только публичные: email, GitHub, LinkedIn, Telegram): https://github.com/sotass линкед ин ссылку потом дам
> Student ID: 24B031712
> Группа (Tue, 13 - 16 / Tue, 16 - 19 / Thu, 14 - 17): Thu 14-17

The structured specification that Claude used as the initial prompt (requirements, tech constraints, the data-testid and data-section markers, design and content) is saved word for word in [`docs/evidence/initial_prompt.md`](../docs/evidence/initial_prompt.md).

## Complete response

Claude created `src/index.html`, `src/404.html`, `src/css/style.css`, `src/js/i18n.js`, `src/js/main.js`, `src/.htaccess` and four SVG images. It started a local server and checked the result in a browser, then replied:

> Первая версия сайта готова, она открыта в браузерной панели справа.
>
> **Что я проверил:**
> - все 8 секций на месте с нужными `data-section`;
> - кнопки KK/RU/EN переключают весь текст, `<html lang>` и заголовок вкладки, выбранный язык сохраняется;
> - во всех трёх языках одинаковый набор ключей, непереведённых нет;
> - на ширине 375px нет горизонтального скролла, мобильное меню работает;
> - ошибки формы показываются на текущем языке;
> - у всех картинок есть alt, `http://`-ссылок нет.
>
> **Нашёл один дефект:** на телефоне имя в шапке обрезается («Батжан …»). Исправлю во второй итерации и запишу в тесты как реальный найденный баг.
>
> Первая версия сохранена как evidence (`docs/evidence/first_output/` и три скриншота). Это требование «first usable output».
>
> **Нужны ответы, чтобы на сайте не было неправды:**
> 1. **Предметы.** Я поставил типичный список: Programming Principles, ООП, Алгоритмы и структуры данных, Базы данных, Веб-разработка, Дискретная математика, Матанализ, Software Engineering. Что из этого ты реально проходил? Что убрать, что добавить?
> 2. **Имя на казахском:** «Батжан Әлішер» правильно? Или пишешь «Алишер»?
> 3. **Email для формы.** Форма открывает почтовое приложение с письмом на твой адрес, поэтому нужен email, который не жалко показать. Если не хочешь, уберу форму, оставлю GitHub/LinkedIn и тесты формы переделаю.
> 4. **Город школы** (необязательно).

The full generated code of this first version is in [`docs/evidence/first_output/`](../docs/evidence/first_output/), with screenshots `first_output_desktop_en.jpg`, `first_output_mobile_kk.jpg` and `first_output_mobile_menu.jpg`.

## Output used

The whole first version: page structure, all 8 sections, the i18n mechanism (`data-i18n` + one dictionary), the mobile menu, the form validation, `.htaccess` and the 404 page. All of it was kept as the base for iteration 2.

## Problems found

- The student gave no subjects, so Claude added a **draft** subject list. It could be a false claim, so Claude asked the student to confirm it.
- The name order and the Kazakh spelling ("Әлішер") were guesses.
- There was no email, so the contact form had no recipient (`contactEmail: ""`).
- At 375 px the name in the header was cut off ("Батжан …").
- `main.js` had a duplicated list of form fields (a local `fields` array and a `fields()` function).

## Changes made

All of these were fixed in the next exchanges: subjects, name and email were taken from the student's answers, the header was fixed and the helper was renamed `formFields()` (see exchange 3).

## Verification sources

- In-browser checks (Claude browser pane, http://localhost:8765): the translation-key comparison script, `<html lang>` after each button, `scrollWidth` at 375 px, an empty form submit in RU and EN, `fetch('/nope')` returning 404.
- Submission Guide, "Website rules for automated checks".
