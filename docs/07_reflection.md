# Reflection (400-600 words)

## From first prompt to launch

During the semester we built projects in Bolt, so my first question was whether I had to use Bolt again.
I decided to use one AI coding agent, Claude Code, for the whole project, and I set one rule at the start:
the AI writes files and gives me commands, but I make every commit, the tag and the deployment myself.

The first prompt contained my real data: university, school, hobbies and plans. The first version worked,
but it did not feel like mine. It had a light "running track" design, too many subjects and a made-up
feeling. In the second iteration I cut the subjects to the five I really studied, changed the name order,
removed the school number and asked for a dark, text-first design inspired by joseph.cv, plus a Reading page
with my books and their covers. At one point I asked the AI to invent a project for the Projects section.
It refused and explained that a false claim on a CV site is worse than an empty section. I agreed, and the
section shows only my GitHub profile.

The deployment was more work than I expected. The InfinityFree File Manager could not unzip, so I uploaded the
folders by hand. Moving the project out of OneDrive before `git init` was also a lesson: a synced folder and Git
do not mix well.

## What I verified

The tests ran on the real hosted site, not only locally, and that mattered. Local tests could not find the
most interesting problems:

- InfinityFree sets its own `__test` cookie, so my privacy text "no cookies" was false. We corrected it in three languages.
- After I re-uploaded the fix, the browser still showed the old text because of caching. We added `no-cache` headers and versioned file links.
- The File Manager re-encodes images, so the Reading page became almost 1 MB.

I checked the contact form myself on a real device, because the AI's browser cannot open an email app.
Lighthouse first gave 63-67. The AI did not accept that as a site problem: from the metrics it saw that
1 MB of JavaScript came from my browser extensions. In an Incognito window the score was 99 for performance
and 100 for accessibility, best practices and SEO. A friend also looked at the site and did not find problems.

In the agentic review I did not accept everything. I accepted three fixes, changed one and rejected three,
for example a suggestion that conflicted with the CSP, and one that would print my email address on the page.

## Remaining limitations

- The free hosting has an anti-bot check, so tools without JavaScript cannot read the site.
- The contact form depends on the visitor's email app; the address is visible in the source.
- The language is applied by JavaScript, so search engines mostly see English.
- The book covers belong to their publishers. I listed every source in LICENSES.md.

## Next improvement

First, upload the covers over FTP so they keep their original size. Then add a real project to the
Projects section when I finish one. That is better than inventing one now. Later, a server-side contact
form on a host that allows email, and separate URLs per language for better SEO.
