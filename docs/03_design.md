# Design

## Sitemap and wireframes

- Sitemap: [diagrams/sitemap.mmd](diagrams/sitemap.mmd)
- Desktop wireframe: [diagrams/wireframe-desktop.svg](diagrams/wireframe-desktop.svg)
- Mobile wireframes (menu closed, menu open, Reading page): [diagrams/wireframe-mobile.svg](diagrams/wireframe-mobile.svg)

```
index.html ─┬─ #intro ─ #education ─ #subjects ─ #activities ─ #projects ─ #plans ─ #contact ─ #privacy
            └─ reading.html (titles left, covers right) ── back to index.html
404.html ──── back to index.html
```

## UML diagrams

Editable Mermaid sources (render with https://mermaid.live or the VS Code Mermaid extension):

| Diagram | File | Type |
| --- | --- | --- |
| Use cases of visitor and owner | [diagrams/usecase.mmd](diagrams/usecase.mmd) | Use-case (flowchart notation) |
| Switching the language | [diagrams/sequence_language.mmd](diagrams/sequence_language.mmd) | Sequence |
| Static site components | [diagrams/component.mmd](diagrams/component.mmd) | Component |
| Page structure | [diagrams/sitemap.mmd](diagrams/sitemap.mmd) | Sitemap |

## Architecture and page structure

A **static, client-side site**: three HTML pages, one stylesheet, three scripts and 17 local cover images. There is no build step,
server code or database. Apache on InfinityFree serves the files over HTTPS. `.htaccess` adds the HTTPS
redirect, the custom 404 page and security headers.

| Layer | Files | Responsibility |
| --- | --- | --- |
| Structure | `index.html`, `reading.html`, `404.html` | Semantic HTML: `header`, `nav`, `main`, `section[data-section]`, `footer`. English text is the no-JS fallback. |
| Presentation | `css/style.css` | Dark theme, custom properties, mobile-first media queries at 560, 640 and 900 px, reduced-motion support |
| Content | `js/i18n.js`, `js/books.js` | All translatable text (kk, ru, en) and the reading list as data |
| Behaviour | `js/main.js` | Language switching, mobile menu, active-section highlight, scroll reveal, form validation, reading list rendering |
| Hosting | `.htaccess` | HTTPS redirect, `ErrorDocument 404`, `nosniff`, referrer policy, frame protection, no directory listing |

`main.js` is one IIFE with small functions (`applyLang`, `initMenu`, `initActiveNav`, `initReveal`, `initForm`,
`renderBooks`). It works on all three pages and skips features whose elements are missing.

## Navigation

- **Desktop (≥ 900 px):** a sticky top bar with the name, role, city (Almaty) and language buttons on the same columns as the About / Education / Links blocks below, and one row of section links under it.
  The link of the section in view is highlighted (IntersectionObserver).
- **Mobile (< 900 px):** the section links collapse behind a menu button (`data-testid="menu"`, `aria-expanded`).
  The language buttons always stay visible in the bar, so switching never needs the menu.
  The menu closes after a link is chosen or Escape is pressed.
- A skip link ("Skip to main content") is the first focusable element on every page.
- Reading and 404 pages link back to the main page (× button, footer link, name).

## Language switching

See [diagrams/sequence_language.mmd](diagrams/sequence_language.mmd).

1. Every translatable element has `data-i18n="key"`. Attributes such as `aria-label`, `alt` and `content`
   use `data-i18n-attr="attr:key"`.
2. `applyLang(lang)` sets `document.documentElement.lang`, replaces all texts and attributes from
   `I18N[lang]` (falling back to English for a missing key), updates `aria-pressed` on the buttons and
   re-renders visible form errors in the new language.
3. The choice is saved in `localStorage` (`lang`) and restored on the next visit and on every page.
4. There is no page reload, so the visitor stays at the same scroll position: they do not get lost.
5. The `<title>` and meta description are translated too.

## Storage

- No server-side storage or database. The site sets no cookies; InfinityFree adds its own technical `__test` anti-bot cookie, which the privacy section mentions.
- `localStorage` keeps one value: the selected language (`kk`, `ru` or `en`). If storage is blocked,
  the site still works and falls back to English.
- The contact form stores nothing; it builds a `mailto:` link.
- The source of truth is the public GitHub repository. InfinityFree `htdocs` is a deployed copy.

## Design decisions and trade-offs

| ID | Decision | Alternatives | Why | Trade-off |
| --- | --- | --- | --- | --- |
| DD-01 | **Plain HTML/CSS/JS, no framework or build step** | React/Vite (Bolt's default), Bootstrap, Tailwind | Files upload to InfinityFree as they are; fast (no JS bundle); easy to explain every line; nothing to update | More manual work for repeated markup (the header is repeated in 3 pages); no components |
| DD-02 | **Client-side i18n with one dictionary file** | Three copies of every page (`/kk/`, `/ru/`, `/en/`); PHP includes | One HTML structure, so all languages stay consistent; switching keeps the scroll position; translators edit one file | Search engines see only English HTML; text appears in the stored language a moment after load; needs JavaScript (English fallback without it) |
| DD-03 | **Contact form via `mailto:`** | PHP `mail()`; a form service (Formspree) | InfinityFree free plan blocks `mail()`; third-party services add trackers and send visitor data to another company | Needs an email app on the visitor's device; the address is visible in the source |
| DD-04 | **Dark, text-first design (inspired by joseph.cv) instead of the first light "running track" design** | Keep the first version | The student preferred it after reviewing v1; a text-first design loads fast and fits the content (no photos) | The first design had to be rewritten (iteration 2); a dark theme needs careful contrast checks |
| DD-05 | **Language buttons always visible, not inside the mobile menu** | Put them in the menu | One tap to switch on any page and screen; simpler for automated checks | Less space in the mobile bar, so the role and city are hidden below 560 px |
| DD-06 | **Reading page: plain titles on the left, a cover grid on the right (stacked on phones); hovering or focusing a title highlights its cover and dims the others** | Titles as links to shops; covers hotlinked from the shops | The student wanted the joseph.cv look with photos but no links; local covers pass the CSP and do not leak visitors' IPs to shops | 17 images (≈ 0.6 MB) to host; covers are copyrighted, so their sources are recorded in LICENSES.md; a cover without a file falls back to a drawn typographic cover |

## Reused components

No third-party components, libraries, fonts or icons are reused. Fonts are system fonts, icons are
Unicode characters (↗, ×) and the favicon is a hand-written SVG. The only third-party assets are the
book covers in `src/img/books/`. Licences of everything referenced:
[../LICENSES.md](../LICENSES.md).
