---
id: 1
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5)
stage: planning
---
## Prompt summary

The student attached the assignment slides, the submission guide and the repository template, and asked for help planning TSIS #01.
Claude read all three files and produced a plan: what must be submitted, which parts the AI can do, and which parts only the student can do.

## Exact prompt

> нужна помощь по тсис. Ща отправлю все

(next message, with three attached files: `Lesson 14 - Software Engineering - TSIS 01.pdf`, `TSIS #01 Submission Guide 1.pdf`, `tsis01-template 1.zip`)

> You must complete the form provided via the MS Forms link. This is MANDATORY. Failure to do so will result in a score of 0. All assignments are graded exclusively based on this form. First, complete the assignment as described in "Lesson 14 - Software Engineering - TSIS 01.pdf," then format it according to the "TSIS #01 Submission Guide.pdf" for submission and grading. Read the instructions in the file "TSIS #01 Submission Guide.pdf 1" carefully.
>
> вот текст препода и зипка с остальными файлами. Форму не отправил

## Complete response

> Всё прочитал. Главное: **дедлайн сегодня, 6 декабря, 23:59 (UTC+5)**, так что надо двигаться быстро.
>
> **Что нужно сдать**
> 1. **Сайт-визитка** на трёх языках (KK/RU/EN), с адаптивом под телефон. Хостинг на InfinityFree с HTTPS. Обязательные метки для автопроверки: `data-testid="lang-kk/ru/en"`, при смене языка меняется `<html lang>`, секции `data-section` (intro, education, subjects, activities, projects, plans, contact, privacy), alt у картинок, без горизонтального скролла на 375px.
> 2. **Публичный GitHub-репозиторий** `tsis01-<StudentID>` со структурой из шаблона (он уже распакован): README, AGENTS, LICENSES, submission.json, `docs/01–08`, requirements.csv (не меньше 8 FR, 6 NFR, 6 US с AC), tests.csv (не меньше 12 тестов), диаграммы в Mermaid, 6 и больше AI-обменов в `ai/`.
> 3. **Файлы в `submission/`**: Report.pdf, AI_Evidence.pdf, Demo.txt, Source.txt, presentation.pptx.
> 4. **Несколько коммитов**, тег `v1.0`, потом MS Form с SHA этого коммита.
>
> **Что сделаю я:** сайт, все доки и CSV, диаграммы, отчёт PDF, AI Evidence PDF, презентацию. Наш с тобой диалог и есть реальные AI-обмены (Claude Code, Claude Opus 5.5), их и запишем.
>
> **Что можешь сделать только ты** (в гайде прямо сказано, что тесты, обмены и чекпоинты должны быть реальными, иначе нарушение):
> - создать аккаунт InfinityFree и залить файлы;
> - создать репозиторий на GitHub и запушить (я подготовлю команды);
> - дать протестировать сайт хотя бы одному человеку и рассказать мне, что он нашёл;
> - рассказать, какие чекпоинты с преподом реально были (если не было, так и напишем);
> - отправить MS Form.
>
> **Пришли о себе** (только то, что готов публиковать: никаких телефонов, адресов и оценок): Student ID, ФИО, группа; специальность в КБТУ и курс; школа; 5–8 пройденных предметов; хобби, достижения, внеучебная активность; проекты; планы; контакт; пожелания по стилю; есть ли аккаунты GitHub и InfinityFree.

Follow-up in the same planning stage. The student asked whether Claude may be used instead of Bolt. Claude answered that slide 47 allows "any vibe coding platform" and lists Claude, and proposed a hybrid (first version in Bolt, then Claude Code). The student replied:

> у меня мало токенов и как будто ты лучше сделаешь

Claude agreed to do everything in Claude Code, with `vibe_platform: "Claude Code"` and the GitHub repository as `vibe_project_url`. The student added:

> ок тогда так сделаем. Ноо ты не будешь ничего коммитить. Я сам буду

Claude confirmed that it would only create files and give commit commands, and that the student would make all commits.

## Output used

- The list of deliverables and the split of work between the AI and the student.
- The decision to use Claude Code as the only coding tool.
- The rule that the student makes every commit (also written in `AGENTS.md`).
- `docs/requirements.csv` and `docs/01_requirements.md` were then written **before any code** (T1).

## Problems found

- The first suggestion to use Bolt did not fit the student's limited free tokens.
- `vibe_project_url` has no natural value for a local tool like Claude Code.

## Changes made

- Dropped Bolt. The repository URL is used as `vibe_project_url`, and this is explained in `submission/02_Source.txt`.
- The AI never runs `git commit`, `git tag` or `git push`.

## Verification sources

- Assignment slides 43–53 (submission package, platform indication, deadline), Submission Guide pages 1–4.
- The template ZIP structure was compared with the guide's repository tree.
