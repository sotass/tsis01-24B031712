Build a personal website for a KBTU (Kazakh-British Technical University) student. Follow these requirements exactly.

TECH
- Plain static files only: index.html, 404.html, css/style.css, js/i18n.js, js/main.js. NO React, NO Vite, NO npm, NO build step: the files will be uploaded as they are to static hosting (InfinityFree htdocs).
- No external http:// resources. Only system fonts or one Google Font over https. No analytics, no cookies.
- <meta charset="utf-8">, a viewport meta tag and a meaningful <title>.

LANGUAGES (required)
- Three languages: Kazakh (kk), Russian (ru), English (en). Default: en.
- All translatable text lives in ONE object in js/i18n.js: { kk: {...}, ru: {...}, en: {...} }. HTML elements use data-i18n="key". Also translate the <title>, the meta description, form placeholders and validation messages.
- Language buttons in the header, visible on every page: <button data-testid="lang-kk">KK</button>, <button data-testid="lang-ru">RU</button>, <button data-testid="lang-en">EN</button>. The active one has aria-pressed="true".
- Switching language sets document.documentElement.lang to kk/ru/en, saves the choice in localStorage and keeps the scroll position.

SECTIONS (one page, each a <section> with these exact data-section values and ids)
intro, education, subjects, activities, projects, plans, contact, privacy.
- Sticky header with the name and anchor navigation to all sections. On screens below 768 px the navigation collapses behind a hamburger button with data-testid="menu" and aria-expanded.
- contact: professional links plus a form (name, email, message) with client-side validation (required fields, valid email, message 10-1000 characters). Show error messages under the fields in the current language. On success, open a mailto: link with the message prefilled (the hosting cannot send email).
- privacy: a short statement that the site publishes no phone number, address, grades or documents, uses no cookies or trackers, and only stores the language choice in localStorage.
- 404.html: the same header and language buttons, a short "page not found" message in three languages and a link home.

DESIGN
- Clean, minimal, professional, inspired by karpathy.ai (a timeline for education) and mihaileric.com (concise identity). Original design, not a copy.
- Mobile-first and responsive from 375 px to 1920 px, with NO horizontal scrolling at 375 px.
- Light subtle animations (fade-in on scroll) that respect prefers-reduced-motion.
- Accessibility: semantic header/nav/main/footer, a skip link, visible focus styles, WCAG AA contrast, alt text on every image.
- Use a simple CSS/SVG avatar with initials instead of a photo.

CONTENT (use exactly this, do not invent anything; translate into kk and ru)
- Name: Batzhan Alisher
- Intro: (write it yourself) a short, honest introduction: a 3rd-year Information Systems student at KBTU who wants to become a software engineer
- KBTU: School of Information Technology and Engineering (SITE), major Information Systems, year 3 (enrolled in 2024)
- High school: Secondary School No. 13, graduated in 2024
- Completed subjects: (draft list, the student will confirm before release) Programming Principles, Object-Oriented Programming, Algorithms and Data Structures, Databases, Web Development, Discrete Mathematics, Calculus, Software Engineering (in progress)
- Hobbies: running, reading books, calisthenics
- Achievements: none formal; only true facts (graduated from school and was admitted to KBTU in 2024; built and deployed this website)
- Extracurricular: none yet; say so honestly
- Projects: none besides this website; show this website (repository https://github.com/sotass/tsis01-24B031712) and the GitHub profile
- Plans: become a Software Engineer
- Contacts: GitHub https://github.com/sotass (LinkedIn will be added later)
