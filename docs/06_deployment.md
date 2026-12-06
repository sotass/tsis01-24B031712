# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Used for | URL | HTTPS |
| --- | --- | --- | --- |
| InfinityFree (free plan, account `if0_43627134`) | The public website (static files in `htdocs`) | https://batzhan.nfy.fyi | Yes. Free SSL certificate provided automatically for the subdomain; `.htaccess` redirects every `http://` request to `https://` |
| GitHub | Source code, documentation, release tag | https://github.com/sotass/tsis01-24B031712 | Yes |
| Claude Code (Claude desktop app) | AI coding agent used to build, test and review the site; it has no public project page, so `vibe_project_url` points to the repository | — | — |

No database, server-side code, analytics or other services are used.

## Public URL

**https://batzhan.nfy.fyi**

- Main page: https://batzhan.nfy.fyi/
- Reading page: https://batzhan.nfy.fyi/reading.html
- Custom 404: any unknown path, e.g. https://batzhan.nfy.fyi/this-page-does-not-exist

## Release tag

`v1.0` on the `main` branch of https://github.com/sotass/tsis01-24B031712. The tag is created by the student
after the last documentation commit (the AI agent never commits or tags):

```
git tag v1.0
git push origin v1.0
git rev-parse v1.0
```

The commit SHA printed by the last command is the one entered in the MS Form.

## Launch date

**2026-12-06.** The hosting account and subdomain were created and the first files uploaded on this date;
fixes from testing and review were uploaded the same day.

### How the site was deployed

1. Created a free hosting account on InfinityFree with the subdomain `batzhan.nfy.fyi` (directory `htdocs`).
2. Uploaded the contents of `src/` (not the folder itself) with the InfinityFree File Manager:
   `index.html`, `reading.html`, `404.html`, `.htaccess`, `css/`, `js/`, `img/`.
   A zip upload was tried first, but this File Manager cannot extract archives, so the files and folders were dragged in directly.
3. Checked that the site opens over HTTPS and that `http://` redirects to `https://`.
4. After each fix only the changed files were uploaded again (replace).

To redeploy from scratch: download the `v1.0` tag from GitHub and upload the contents of `src/` to `htdocs`.

## Screenshots

| Screenshot | What it shows |
| --- | --- |
| [evidence/deployment/hosted_home_desktop_en.jpg](evidence/deployment/hosted_home_desktop_en.jpg) | Hosted main page, desktop, English |
| [evidence/deployment/hosted_reading_desktop_ru.jpg](evidence/deployment/hosted_reading_desktop_ru.jpg) | Hosted Reading page, desktop, Russian |
| [evidence/testing/T08_mobile_home_375.jpg](evidence/testing/T08_mobile_home_375.jpg) | Hosted main page at 375 px |
| [evidence/testing/T09_mobile_menu_open.jpg](evidence/testing/T09_mobile_menu_open.jpg) | Mobile menu open |
| [evidence/testing/T15_404_page.jpg](evidence/testing/T15_404_page.jpg) | Custom 404 page on the host |
| [evidence/testing/T22_lighthouse_incognito_99.png](evidence/testing/T22_lighthouse_incognito_99.png) | Lighthouse on the hosted site: 99 / 100 / 100 / 100 |

## Checks on hosted site

All on 2026-12-06 against https://batzhan.nfy.fyi (details in [04_testing.md](04_testing.md) and [tests.csv](tests.csv)):

| Check | Result |
| --- | --- |
| HTTPS, `http://` → `https://` redirect, no mixed content | Pass (T-18) |
| Security headers from `.htaccess` (`nosniff`, `Referrer-Policy`, `X-Frame-Options`) | Pass (T-18) |
| `Cache-Control: no-cache` on HTML/CSS/JS, images cached 30 days | Pass (D-06) |
| Language switching kk/ru/en, `<html lang>`, title, persistence after reload | Pass (T-01 to T-04) |
| All `data-section` and `data-testid` markers present | Pass |
| No horizontal scrolling at 375 px on every page | Pass (T-08) |
| Mobile menu | Pass (T-09) |
| Contact form validation and the email app opening on a real device | Pass (T-10 to T-12) |
| Custom 404 with HTTP status 404, also on nested paths | Pass (T-16) |
| Reading page: 17 covers load, hover/focus highlight | Pass (T-15, T-17) |
| Lighthouse mobile (Incognito) | Performance 99, Accessibility 100, Best Practices 100, SEO 100 (T-22) |
| Page weight | Main page ≈ 16 KB; Reading page ≈ 990 KB (T-21, see limitations) |

## Hosting limitations

- **Anti-bot check.** InfinityFree answers the first request with a JavaScript check that sets a technical
  `__test` cookie and redirects to `?i=1`. Browsers pass it automatically; tools that do not run JavaScript
  (curl, simple crawlers) only see the check page, and Lighthouse warns about the redirect. The privacy section
  mentions this cookie. The cookie is tied to the browser, so changing the browser's user agent (as device
  emulation does) can make the host answer a script request with the check page until the cookie is renewed.
- **Image re-encoding.** The File Manager re-encodes uploaded JPEGs (GD), making the covers about 1.6× larger
  than in the repository. Uploading `img/books` over FTP would keep the original files.
- **Caching.** Before the `Cache-Control` rule, InfinityFree let browsers keep CSS and JS for 30 days, so
  updates were not visible. Fixed with `no-cache` and versioned links (`?v=1.0`); the version must be raised
  when CSS or JS change.
- **No server-side email.** The free plan blocks PHP `mail()`, so the contact form opens the visitor's email app.
- **Speed and availability.** Free hosting can be slow at times and has daily resource limits; the site is
  small (about 16 KB for the main page) to stay well inside them.
- **No server-side logs or backups on the free plan.** The GitHub repository and the `v1.0` tag are the backup.
