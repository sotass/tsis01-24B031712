# Content, privacy and ethics

## Content inventory (kk, ru, en)

All text lives in `src/js/i18n.js` under the same keys in three languages. The student supplied the facts;
Claude Code drafted the wording and the translations; the student reviewed them.

| Section | Content | en | ru | kk | Source / owner |
| --- | --- | --- | --- | --- | --- |
| Page metadata | title, description for index, reading, 404 | ✓ | ✓ | ✓ | Student |
| Navigation | 9 links, skip link, menu label, language group label | ✓ | ✓ | ✓ | Student |
| intro | Name, short introduction, education and links summary | ✓ | ✓ | ✓ | Student (wording drafted by AI, approved) |
| education | KBTU, school (SITE), major Information Systems, 3rd year; secondary school, graduated 2024 | ✓ | ✓ | ✓ | Student |
| subjects | 5 completed or current subjects with one-line descriptions | ✓ | ✓ | ✓ | Student chose the list; descriptions drafted by AI and approved |
| activities | Hobbies (running, reading, calisthenics), achievement, extracurricular | ✓ | ✓ | ✓ | Student |
| projects | GitHub profile | ✓ | ✓ | ✓ | Student |
| plans | Now / next / goal | ✓ | ✓ | ✓ | Student ("Software Engineer"), wording drafted by AI |
| contact | Intro, form labels, button, note, 3 validation messages, success message, email subject | ✓ | ✓ | ✓ | Student |
| privacy | Privacy statement | ✓ | ✓ | ✓ | Student |
| Reading page | Intro and 17 books with covers (titles stay in the edition language) | ✓ | ✓ | ✓ | Student's list; titles checked on the shop pages |
| 404 page | Title, text, link home | ✓ | ✓ | ✓ | Student |
| Footer | Version, last updated, "built with" note | ✓ | ✓ | ✓ | Student |

External items:

| Item | Source | Owner |
| --- | --- | --- |
| Favicon (initials "BA", SVG) | Made for this site | Student |
| Photos | None of people; 17 book covers on the Reading page | Publishers (see LICENSES.md) |
| Icons | None used (the ↗ arrow is a Unicode character) | — |
| Certificates or documents | None published | — |
| Book source pages | marwin.kz, flip.kz, kaspi.kz, ozon.kz, amazon.com, goodreads.com, books.google.kz | Website owners (recorded in books.js, not linked on the page) |

## Public / private / omitted

| Personal detail | Decision | Reason |
| --- | --- | --- |
| Full name (Alisher Batzhan) | Public | Needed to identify the author |
| University, school, major, year | Public | Required content |
| Previous school | Public, without number or city | Required content; the number and city were removed at the student's request |
| Completed subjects | Public | Required content |
| Hobbies | Public | Required content, low risk |
| Contact email | Public (via the contact form) | The student chose it as the contact method and knows it is visible in the source code |
| GitHub username | Public | Professional link |
| LinkedIn profile | Public (link in Links and the footer) | Professional link chosen by the student; tracking parameters removed from the URL |
| Student ID | Omitted from the website | Only in the repository name and submission files, as the course requires |
| Grades, GPA | Omitted | Forbidden by the assignment |
| Phone number, home address, city | Omitted | Private |
| Photos of the student or others | Omitted | Not needed; avoids consent issues |
| Documents, certificates | Omitted | Forbidden by the assignment |
| Information about other people | Omitted | No permission needed because none is published (book authors are public figures named as authors only) |

## Permissions

No photos or information about other people are published, so no permissions were needed.
The design idea from joseph.cv is used only as inspiration. No code, text or images were copied.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| **Oversharing.** Personal details become public forever and the repository is public too. | Medium | High | Each detail was classified above. The school number, city and phone are not published. The student agreed that the email will be visible. The repository and its history are checked for private data before the release. |
| **Copyright.** Copying text, images or code from other sites. | Medium | Medium | The only third-party assets are small book cover images, used to identify books the student read; each source and rights holder is listed in LICENSES.md and a cover is removed on request. No descriptions are copied. The design reference was used as an idea, not copied. |
| **False claims.** The AI may invent achievements, projects or experience. | High | High | The student asked to "invent a project"; the AI refused, and the Projects section shows only the real GitHub profile. The default subject list was cut to the subjects the student confirmed. Achievements are the student's own statement. |
| **Bias in generated text.** AI wording can sound inflated, generic or culturally off, especially in Kazakh. | Medium | Medium | Short and plain text. Kazakh and Russian were reviewed by the student, a native speaker. Marketing phrases were avoided. |
| **Account security.** GitHub, InfinityFree or email accounts are taken over and the site is defaced. | Low | High | Strong unique passwords and 2FA on GitHub and email. No credentials in the repository. The hosting password is never shared or committed. The repository on GitHub is the backup. |
| **Spam to the contact email.** | Medium | Low | The address is not printed as plain text on the page, only used in the form's mailto link. A separate address can replace it later in one place (`CONFIG.contactEmail`). |

## Contact method

The contact form (name, email, message) validates input in the browser and opens the visitor's email app
with a prefilled message to the student. No data is sent to or stored on the server, so no personal data
of visitors is collected by the website. The privacy section on the page explains this in all three languages.
