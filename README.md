# bevirtus.org

The BeVirtus website: Stoic stories and essays by Theodoros, and the page for the BeVirtus iPhone app.

Built with Jekyll and hosted on GitHub Pages. GitHub rebuilds the site by itself every time something is pushed to `main`; there is nothing to install.

## Where things are

| What | Where |
|---|---|
| Site settings (email, App Store link, phase switches) | `_config.yml` |
| Stories | `_stories/` (one Markdown file each) |
| Essays | `_essays/` (one Markdown file each) |
| Template for a new piece | `_templates/new-piece.md` |
| How to write and publish a piece | `WRITING.md` |
| Home page | `index.html` |
| Start here, App, About, Support | `start.html`, `app.html`, `about.html`, `support.html` |
| Sources, Privacy, Terms | `sources.md`, `privacy.md`, `terms.md` |
| Header, footer, app card, FAQ | `_includes/` |
| Page layouts | `_layouts/` |
| Teachers, coins, themes lists | `_data/` |
| Styles and motion | `assets/css/site.css`, `assets/js/site.js` |
| Images | `assets/img/` |
| Fonts (self-hosted, SIL Open Font License) | `assets/fonts/` |

## Rules this site keeps

- **No cookies, analytics, embeds or third-party scripts.** The privacy page says so. If that ever changes, update `privacy.md` the same day.
- **Quotes only from translations that are public domain everywhere:** George Long (Marcus Aurelius 1862, Epictetus 1877) or BeVirtus translations. Never Gummere, Basore, Hicks, Hays or other modern translators: the site is read worldwide.
- **Never change a published piece's file name.** The file name is the web address.
- **Philosopher and theme pages** stay off until each has at least 3 pieces (`show_philosopher_pages`, `show_theme_pages` in `_config.yml`).

## App Store badge

Download Apple's official "Download on the App Store" badge (black, SVG) from https://tools.applemarketingtools.com and save it as `assets/img/app-store-badge.svg`. The site switches to it automatically.

## Domain

The `CNAME` file holds `bevirtus.org`. DNS is set at Porkbun (see the launch notes in the project).
