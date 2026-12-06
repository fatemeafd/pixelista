# AI Usage Log

AI use is allowed in this project if it is recorded in this file.

## Rules

- Log every meaningful AI assist (code generation, rewrites, debugging, structure, docs).
- Never put passwords, tokens, API keys, or `.env` contents in the assistant chat.
- Keep entries short: tool, date, task, what you manually verified.

## Template

| Date | Tool | Task | Manual check |
| --- | --- | --- | --- |
| YYYY-MM-DD | Cursor / ChatGPT / … | What was created or changed | What you verified |

## Entries

| Date | Tool | Task | Manual check |
| --- | --- | --- | --- |
| 2026-12-03 | Cursor | Sync `AGENT.md` routes with `App.tsx` (`/`, NotFound) | Compared to current `Routes` |
| 2026-12-03 | Cursor | Style `MemberPage.css`: page shell, project grid/cards, post list/cards, responsive breakpoints | Checked MemberPage layout on desktop + mobile |
| 2026-12-03 | Cursor | Fix header horizontal overflow on 320–344px (PR review) | Browser check at 320px; lint + build |
| 2026-12-03 | Cursor | Add dir=auto + text-align:start for education list (PR review) | Checked MemberPage markup/CSS |
| 2026-12-03 | Cursor | Add dir=auto on skill labels (PR review) | Checked MemberPage skills list |
| 2026-12-04 | Cursor | Make `NotFound` accept title/text/back props; reuse in MemberPage, ProjectDetails, BlogPost | lint + build |
| 2026-12-04 | Cursor | Update `AGENT.md`: add `npm run test` and full routes after main merge | Compared to `App.tsx` + `package.json` |
| 2026-12-03 | Cursor | Code-review MRs: `feat/react-portfolio`, `feat/blog`, `feat/search-filters` (paste-ready comments) | Compared diffs to project layout (`pages`/`data`/`components`) |
| 2026-12-03 | Cursor | Code-review `feat/pixelistas-home` (colors, member links, footer layout, sticky header) | Checked against screenshots + `index.css` tokens |
| 2026-12-04 | Cursor | Re-review `feat/blog` after fix commit; note leftovers (nav routes, BlogPost tag CSS) | Diffed fix commit vs prior review checklist |
| 2026-12-04 | Cursor | Re-review `feat/pixelistas-home` after author fixes; apply leftovers: `.home-page` scope, sticky header, palette cleanup | Checked Home vs Team pages + CSS vars |
| 2026-12-04 | Cursor | Resolve merge conflicts: `Header.css` (align with `Header.tsx`), `Footer.css`, dedupe `App.tsx` routes/layout | `git status` no longer `UU`; compared to `Header.tsx` / `Footer.tsx` |
| 2026-12-05 | Cursor | Member page: link projects to `/projects/:id`; lowercase member slugs (`fateme`, …) | lint + test + build |
| 2026-12-05 | Cursor | Add Docker build/run commands to README | Checked against Dockerfile + nginx.conf |
| 2026-12-05 | Cursor | Add `docker` job to CI workflow | Checked `.github/workflows/ci.yml` |
| 2026-12-05 | Cursor | Update README PR section: titles/authors + per-member changed files based on merged PR history | Cross-checked PR list and changed paths against git history |
| 2026-12-05 | Cursor | Open project details from a card click with onClick | Card title opens `/projects/:id`; member link opens `/team/:slug` |
| 2026-12-05 | Cursor | Add Fateme's blog post on the nginx Docker image (`nginx-not-node`) and link it from her profile | Opened `/blog/nginx-not-node` and `/team/fateme` |
| 2026-12-05 | Cursor | Home hero: larger team photo, 4:3 rectangle on desktop, photo below the text on small screens, same side edges as the team cards | Browser: desktop photo beside text; narrow screen text then photo; hero and team cards share both side edges |
| 2026-12-05 | Cursor | Improve Performance: WebP member/home images, `loading="lazy"` below-the-fold, keep only Shabnam 400/700 | Checked image paths + font `@font-face`; compared sizes before/after |
| 2026-12-05 | Cursor | Add blog post `lighthouse-performance` and link it on member profile | Opened `/blog/lighthouse-performance`; word count ≥250 |
| 2026-12-05 | Cursor | SEO fixes: meta description in `index.html` + `public/robots.txt`; short note in performance blog | Checked Lighthouse SEO failures; robots served as real text |
| 2026-12-05 | Cursor | Keep README Demo and Repo on separate paragraphs so save does not join them | Prettier `proseWrap: never` leaves a blank line intact |
| 2026-12-05 | Cursor | Dark theme toggle persisted in localStorage, applied before paint | Toggled theme, reloaded, checked home/team/projects/blog |
| 2026-12-05 | Cursor | Document dark mode in README | Checked the new section against `index.html` and `src/index.css` |
| 2026-12-05 | Cursor | Add PR #27 to the README pull request table | Matched title and URL to the open GitHub PR |
| 2026-12-05 | Cursor | Add PR #28 to the README pull request table | Matched title and URL to the open GitHub PR |
| 2026-12-05 | Cursor | Collapse member-card skills after 3 lines; show the rest on hover | Checked `/team` cards and hover on the extra count |
| 2026-12-05 | Cursor | Simplify member skills: fixed max like ProjectCard, expand on hover | Compared to ProjectCard slice/`+N` pattern |
| 2026-12-05 | Cursor | Mark section titles in every blog post with `##` so the post heading style applies | Opened several `/blog/:slug` pages and checked h2 rendering |
| 2026-12-05 | Cursor | Fix RTL back-link arrow on ProjectDetails (`بازگشت به پروژه‌ها ←`) | Checked `/projects/pixelista` arrow sits left of the text |
| 2026-12-05 | Cursor | Replace theme toggle text with `light.svg` and `dark.svg` | Toggled the header button in light and dark |
| 2026-12-05 | Cursor | Reserve two lines for member-card roles so skills and the resume button line up | Checked `/team` cards with Vania's two-line role |
| 2026-12-05 | Cursor | Style the skill count like the tags and show the popup on hover, instead of expanding the card on hover | Opened Vania's `+12` popup on `/team` and closed it |
| 2026-12-05 | Cursor | Restyle the extra-skills popup to match the quick-search tooltip | Hovered `+4` on `/team` and compared it with جستجوی سریع |
| 2026-12-05 | Cursor | Add PRs #29–#31 to the README pull request table | Matched title, author, and URL to the GitHub PRs |
| 2026-12-06 | ChatGPT | Improve member skills popup keyboard/touch accessibility and responsive positioning | Verified keyboard, touch, hover, Escape dismissal, mobile widths, and both themes; lint, build, and 40 tests passed |
| 2026-12-06 | ChatGPT | Remove duplicate React skill and correct skill name typos | Checked member cards and confirmed duplicate-key console error was resolved |
| 2026-12-05 | ChatGPT | Add print-friendly styles for member profile pages using `@media print` and `@page`; hide unnecessary UI elements and improve spacing and layout | Tested print preview and checked page layout and spacing |
| 2026-12-06 | ChatGPT (Elena) | Resolve merge conflicts in AI-USAGE.md and members.ts while integrating main into Vania's branch | Compared staged changes against origin/main and verified all team contributions were preserved |
| 2026-12-06 | ChatGPT (Elena) | Identify and fix missing article reference on Vania's profile | Verified both articles appear on the member profile |
| 2026-12-06 | ChatGPT (Elena) | Implement fenced code-block parsing and LTR rendering with responsive and accessible styling | Added 8 parser unit tests; verified both themes, mobile layout, and existing articles; lint, build, and all 48 tests passed |
