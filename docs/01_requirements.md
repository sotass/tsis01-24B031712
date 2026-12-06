# Requirements baseline

All requirements, user stories and acceptance criteria with stable IDs are in
[requirements.csv](requirements.csv). This file explains the context around them.
The baseline was written before any code was generated.

## Target audience

- KBTU teachers who assess the TSIS work.
- Classmates and other students.
- Possible internship recruiters and employers.
- Visitors who read Kazakh, Russian or English.

## User goals

- Quickly learn who the student is, where they study and what they study.
- See completed subjects, projects and activities as evidence of skills.
- Read the site in their preferred language on a phone or a computer.
- Contact the student through a safe channel without seeing private data.

## Scope

A static personal website: one main page, a Reading page with a book list (added in iteration 2) and a 404 page, with these sections:
intro, education, subjects, activities, projects, plans, contact, privacy.
It has three languages (kk, ru, en) with client-side switching, a responsive layout,
light animations and a contact form that validates input and opens the visitor's email client.
It is hosted on an InfinityFree free subdomain over HTTPS.

## Constraints

- Free tools only: InfinityFree free hosting and subdomain, an AI coding assistant (Claude Code), public GitHub.
- Static hosting: no Node.js on the server. InfinityFree free plan blocks PHP `mail()`, so the form cannot send email from the server.
- Plain HTML, CSS and JavaScript with no build step, so the files can be uploaded straight to `htdocs`.
- Deadline: 6 December 2026, 23:59 (UTC+5).
- The repository is public, so it must contain no secrets or private data.

## Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| RK-01 | Machine translation into Kazakh is inaccurate | The student reviews every Kazakh string manually |
| RK-02 | Oversharing personal data | Content classification in 02_content_privacy.md |
| RK-03 | The AI generates fabricated claims or placeholder text | Every generated sentence is checked against real facts |
| RK-04 | InfinityFree downtime or a slow SSL certificate | Test early; keep the source backed up in GitHub |
| RK-05 | Running out of free tokens on a vibe-coding platform (Bolt) | Use Claude Code locally for generation and refinement; keep every change in Git |
| RK-06 | Not enough time before the deadline | Prioritised backlog; iteration 2 items are lower priority |

## Exclusions

- No authentication or private area (`has_auth: false`).
- No database, CMS or server-side code.
- No analytics, advertising cookies or third-party trackers (the hosting's own technical `__test` cookie is the only cookie, see 04_testing.md).
- No phone number, home address, grades, documents or private photos.
- No paid domain or hosting.

## Backlog and iterations

| Priority | Item | Requirements | Iteration |
| --- | --- | --- | --- |
| 1 | Page skeleton and all content sections | FR-03 to FR-08, FR-10 | 1 |
| 2 | Three-language switching with persistence | FR-01, FR-02, NFR-02, NFR-07 | 1 |
| 3 | Responsive layout and mobile menu | FR-11, NFR-01 | 1 |
| 4 | Privacy rules applied to the content | NFR-04 | 1 |
| 5 | Contact form with validation in three languages | FR-09, NFR-05 | 2 |
| 6 | Accessibility pass (skip link, focus, contrast, alt) | NFR-03 | 2 |
| 7 | Custom 404 page | FR-12 | 2 |
| 8 | Performance and compatibility checks, animations | NFR-06, NFR-08 | 2 |
| 9 | Reading page with book list (requested after the first version) | FR-13 | 2 |

**Iteration 1:** first version generated with Claude Code from the initial prompt ([evidence/initial_prompt.md](evidence/initial_prompt.md)): all sections, content and language switching.
**Iteration 2:** redesign after the student reviewed the first version, content corrections, the Reading page, and quality work based on testing and the agentic review.

What changed after each supervision checkpoint is recorded in [08_checkpoints.md](08_checkpoints.md).
