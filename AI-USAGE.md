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
| 2026-12-03 | Cursor (Fateme) | Sync `AGENT.md` routes with `App.tsx` (`/`, NotFound) | Compared to current `Routes` |
| 2026-12-03 | Cursor (Fateme) | Style `MemberPage.css`: page shell, project grid/cards, post list/cards, responsive breakpoints | Checked MemberPage layout on desktop + mobile |
| 2026-12-03 | Cursor (Fateme) | Fix header horizontal overflow on 320–344px (PR review) | Browser check at 320px; lint + build |
| 2026-12-03 | Cursor (Fateme) | Add dir=auto + text-align:start for education list (PR review) | Checked MemberPage markup/CSS |
| 2026-12-03 | Cursor (Fateme) | Add dir=auto on skill labels (PR review) | Checked MemberPage skills list |
| 2026-12-04 | Cursor (Fateme) | Make `NotFound` accept title/text/back props; reuse in MemberPage, ProjectDetails, BlogPost | lint + build |
| 2026-12-04 | Cursor (Fateme) | Update `AGENT.md`: add `npm run test` and full routes after main merge | Compared to `App.tsx` + `package.json` |
| 2026-12-03 | Cursor (Fateme) | Code-review MRs: `feat/react-portfolio`, `feat/blog`, `feat/search-filters` (paste-ready comments) | Compared diffs to project layout (`pages`/`data`/`components`) |
| 2026-12-03 | Cursor (Fateme) | Code-review `feat/pixelistas-home` (colors, member links, footer layout, sticky header) | Checked against screenshots + `index.css` tokens |
| 2026-12-04 | Cursor (Fateme) | Re-review `feat/blog` after fix commit; note leftovers (nav routes, BlogPost tag CSS) | Diffed fix commit vs prior review checklist |
| 2026-12-04 | Cursor (Fateme) | Re-review `feat/pixelistas-home` after author fixes; apply leftovers: `.home-page` scope, sticky header, palette cleanup | Checked Home vs Team pages + CSS vars |
| 2026-12-04 | Cursor (Fateme) | Resolve merge conflicts: `Header.css` (align with `Header.tsx`), `Footer.css`, dedupe `App.tsx` routes/layout | `git status` no longer `UU`; compared to `Header.tsx` / `Footer.tsx` |
| 2026-12-05 | Cursor (Fateme) | Member page: link projects to `/projects/:id`; lowercase member slugs (`fateme`, …) | lint + test + build |
| 2026-12-05 | Cursor (Fateme) | Add Docker build/run commands to README | Checked against Dockerfile + nginx.conf |
| 2026-12-05 | Cursor (Fateme) | Add `docker` job to CI workflow | Checked `.github/workflows/ci.yml` |
| 2026-12-05 | Cursor (Fateme) | Update README PR section: titles/authors + per-member changed files based on merged PR history | Cross-checked PR list and changed paths against git history |
| 2026-12-05 | Cursor (Fateme) | Open project details from a card click with onClick | Card title opens `/projects/:id`; member link opens `/team/:slug` |
| 2026-12-05 | Cursor (Fateme) | Add Fateme's blog post on the nginx Docker image (`nginx-not-node`) and link it from her profile | Opened `/blog/nginx-not-node` and `/team/fateme` |
| 2026-12-05 | Cursor (Fateme) | Home hero: larger team photo, 4:3 rectangle on desktop, photo below the text on small screens, same side edges as the team cards | Browser: desktop photo beside text; narrow screen text then photo; hero and team cards share both side edges |
| 2026-12-05 | Cursor (Fateme) | Improve Performance: WebP member/home images, `loading="lazy"` below-the-fold, keep only Shabnam 400/700 | Checked image paths + font `@font-face`; compared sizes before/after |
| 2026-12-05 | Cursor (Fateme) | Add blog post `lighthouse-performance` and link it on member profile | Opened `/blog/lighthouse-performance`; word count ≥250 |
| 2026-12-05 | Cursor (Fateme) | SEO fixes: meta description in `index.html` + `public/robots.txt`; short note in performance blog | Checked Lighthouse SEO failures; robots served as real text |
| 2026-12-05 | Cursor (Fateme) | Keep README Demo and Repo on separate paragraphs so save does not join them | Prettier `proseWrap: never` leaves a blank line intact |
| 2026-12-05 | Cursor (Fateme) | Dark theme toggle persisted in localStorage, applied before paint | Toggled theme, reloaded, checked home/team/projects/blog |
| 2026-12-05 | Cursor (Fateme) | Document dark mode in README | Checked the new section against `index.html` and `src/index.css` |
| 2026-12-05 | Cursor (Fateme) | Add PR #27 to the README pull request table | Matched title and URL to the open GitHub PR |
| 2026-12-05 | Cursor (Fateme) | Add PR #28 to the README pull request table | Matched title and URL to the open GitHub PR |
| 2026-12-05 | Cursor (Fateme) | Collapse member-card skills after 3 lines; show the rest on hover | Checked `/team` cards and hover on the extra count |
| 2026-12-05 | Cursor (Fateme) | Simplify member skills: fixed max like ProjectCard, expand on hover | Compared to ProjectCard slice/`+N` pattern |
| 2026-12-05 | Cursor (Fateme) | Mark section titles in every blog post with `##` so the post heading style applies | Opened several `/blog/:slug` pages and checked h2 rendering |
| 2026-12-05 | Cursor (Fateme) | Fix RTL back-link arrow on ProjectDetails (`بازگشت به پروژه‌ها ←`) | Checked `/projects/pixelista` arrow sits left of the text |
| 2026-12-05 | Cursor (Fateme) | Replace theme toggle text with `light.svg` and `dark.svg` | Toggled the header button in light and dark |
| 2026-12-05 | Cursor (Fateme) | Reserve two lines for member-card roles so skills and the resume button line up | Checked `/team` cards with Vania's two-line role |
| 2026-12-05 | Cursor (Fateme) | Style the skill count like the tags and show the popup on hover, instead of expanding the card on hover | Opened Vania's `+12` popup on `/team` and closed it |
| 2026-12-05 | Cursor (Fateme) | Restyle the extra-skills popup to match the quick-search tooltip | Hovered `+4` on `/team` and compared it with جستجوی سریع |
| 2026-12-05 | Cursor (Fateme) | Add PRs #29–#31 to the README pull request table | Matched title, author, and URL to the GitHub PRs |
| 2026-12-06 | ChatGPT (vania) | Improve member skills popup keyboard/touch accessibility and responsive positioning | Verified keyboard, touch, hover, Escape dismissal, mobile widths, and both themes; lint, build, and 40 tests passed |
| 2026-12-06 | ChatGPT (vania)| Remove duplicate React skill and correct skill name typos | Checked member cards and confirmed duplicate-key console error was resolved |
| 2026-12-05 | ChatGPT (vania)| Add print-friendly styles for member profile pages using `@media print` and `@page`; hide unnecessary UI elements and improve spacing and layout | Tested print preview and checked page layout and spacing |
| 2026-12-06 | ChatGPT (Elena) | Resolve merge conflicts in AI-USAGE.md and members.ts while integrating main into Vania's branch | Compared staged changes against origin/main and verified all team contributions were preserved |
| 2026-12-06 | ChatGPT (Elena) | Identify and fix missing article reference on Vania's profile | Verified both articles appear on the member profile |
| 2026-12-06 | ChatGPT (Elena) | Implement fenced code-block parsing and LTR rendering with responsive and accessible styling | Added 8 parser unit tests; verified both themes, mobile layout, and existing articles; lint, build, and all 48 tests passed |
| 2026-11-28 | ChatGPT (Elena) | Review capstone requirements and prepare for React, project search, filters, and URL state | Reviewed project requirements and team responsibilities |
| 2026-11-28 | ChatGPT (Elena) | Explore pixel-art logo concepts and team visuals | Visually reviewed generated design options |
| 2026-12-02 | ChatGPT (Elena) | Define project types and initial project data | Reviewed types and data structure; lint + build |
| 2026-12-02 | ChatGPT (Elena) | Implement reusable ProjectCard and responsive projects listing | Browser checks on desktop and mobile; lint + build |
| 2026-12-02 | ChatGPT (Elena) | Implement project search and combined member/tag filters | Checked search results, combined filters, and empty states |
| 2026-12-02 | ChatGPT (Elena) | Synchronize project filters with URL state using `useSearchParams` | Checked URL updates, reload persistence, and browser navigation |
| 2026-12-02 | ChatGPT (Elena) | Implement Persian/English search normalization and matching utilities | Checked character variants, whitespace, and search results |
| 2026-12-02 | ChatGPT (Elena) | Implement project detail pages and hide empty sections | Checked detail pages and conditional rendering |
| 2026-12-02 | ChatGPT (Elena) | Implement global command palette and keyboard shortcuts | Checked search, shortcuts, keyboard navigation, and dialog behavior |
| 2026-12-02 | ChatGPT (Elena) | Refine project filter controls and command palette styling | Checked responsive layouts, focus, scrollbar spacing, and alignment |
| 2026-12-02 | ChatGPT (Elena) | Create unit tests for `normalizeText`, `matchesSearch`, and `filterProjects` | Vitest: 40 tests passed |
| 2026-12-02 | ChatGPT (Elena) | Review teammate responsive-layout PR | Checked header layout and text alignment in browser |
| 2026-12-03 | ChatGPT (Elena) | Address PR review comments and improve project implementation | Reviewed code changes; manual checks + lint + test + build |
| 2026-12-03 | ChatGPT (Elena) | Resolve merge conflicts with `origin/main` | Reviewed merged files and Git status; lint + test + build |
| 2026-12-03 | ChatGPT (Elena) | Integrate global command palette into shared header | Checked header integration and palette behavior |
| 2026-12-04 | ChatGPT (Elena) | Improve blog typography, section headings, and article formatting | Reviewed blog layout and heading rendering |
| 2026-12-04 | ChatGPT (Elena) | Draft technical articles on URL state management and Persian search normalization | Compared article content with project implementation |
| 2026-12-04 | ChatGPT (Elena) | Assist with teammate PR reviews and Git workflows | Reviewed source code, diffs, and browser behavior |
| 2026-12-04 | ChatGPT (Elena) | Update resume photo while preserving existing resume content | Visually reviewed PDF |
| 2026-12-05 | ChatGPT (Elena) | Review additional teammate PRs and identify duplicate skill entries | Inspected branch changes and member data |
| 2026-12-06 | ChatGPT (Elena) | Fix project detail button text disappearing on hover | Checked both themes; lint + test + build |
| 2026-12-06 | ChatGPT (Elena) | Fix hamburger menu focus clipping at 320px and improve narrow-screen header spacing | Responsive browser checks; keyboard navigation; lint + test + build |
| 2026-12-06 | ChatGPT (Elena) | Improve focus indicator consistency across brand, navigation links, and theme toggle | Checked mobile/desktop layouts and both themes; lint + test + build |
| 2026-12-06 | ChatGPT (Elena) | Add clickable personal portfolio hyperlink to PDF resume | Verified deployed portfolio URL and reviewed updated PDF |
| 2026-12-06 | ChatGPT (Elena) | Expand README with project features, search, URL state, command palette, accessibility, testing, and AI usage documentation | Compared documentation with source code, test results, and existing README |
| 2026-12-06 | ChatGPT (Elena) | Resolve AI-USAGE.md merge conflict, verify automatically merged CSS and documentation, and update README for newly integrated features | Preserved all 67 existing AI usage entries; reviewed staged diffs; lint, build, all 48 unit tests, and manual regression checks passed |
| 2026-12-07 | ChatGPT (Elena) | Review bilingual PR #35 and resolve five merge conflicts while integrating latest main | Reviewed conflicting and automatically merged files; verified Git merge status and preserved existing functionality |
| 2026-12-07 | ChatGPT (Elena) | Integrate bilingual blog content with the existing blog parser, add translation fallbacks, and preserve theme icons and project navigation | Reviewed merged source code; lint, build, and all 48 unit tests passed |
| 2026-12-07 | ChatGPT (Elena) | Resolve command palette memoization warnings and standardize Kimia's resume filename | Verified zero lint warnings, matching resume path, and consistent PDF filenames |
| 2026-12-07 | ChatGPT (Elena) | Improve bilingual header responsiveness and keyboard focus indicators at narrow mobile widths | Manually checked 320px and 360px layouts, language switching, and focus outline positioning |
| 2026-12-07 | ChatGPT (Elena) | Fix Quick Access category translations, print resume translation, member filter labels, search placeholders, and responsive result layout | Manually checked Persian and English interfaces, search inputs, scrolling, and focus indicators |
| 2026-12-07 | ChatGPT (Elena) | Remove duplicate Persian blog translation object and review translation file formatting | Verified one blogPosts object per language, valid JSON syntax, and inspected semantic Git diffs |
| 2026-12-07 | ChatGPT (Elena) | Review translation coverage and improve bilingual accessible labels, image alternative text, and navigation labels | Reviewed translation keys, inspected accessible labels, and checked both language modes |
| 2026-12-07 | ChatGPT (Elena) | Persist language preference in localStorage and synchronize document language and direction | Verified language switching and persistence after page reload |
| 2026-12-07 | ChatGPT (Elena) | Correct missing blog translations, article dates, member profile article references, and RTL URL rendering | Verified all 11 article translation entries, article metadata, and LTR rendering of URL examples |
| 2026-12-07 | ChatGPT (Elena) | Extend project search and Quick Access with bilingual translations and project aliases while preserving existing normalization and URL state | Tested Persian, English, mixed-language, compact Persian, and unrelated queries in both language modes |
| 2026-12-07 | ChatGPT (Elena) | Debug bilingual search regression caused by matching member roles in project search and resolve duplicate VS Code editor diagnostics | Preserved all 48 original tests and verified successful TypeScript compilation |
| 2026-12-07 | ChatGPT (Elena) | Add 37 regression tests covering bilingual search, command search, translation utilities, project aliases, and category filtering | All 85 unit tests passed across 7 test files |
| 2026-12-07 | ChatGPT (Elena) | Review project translation fallbacks and correct Freshio technology information and category tags | Reviewed fallback implementation, inspected Git history, confirmed technologies, and passed category-filter tests |
| 2026-12-07 | ChatGPT (Elena) | Correct project card title and description direction for Persian and English | Verified truncation direction, language switching, and responsive layouts at 320px and desktop widths |
| 2026-12-07 | ChatGPT (Elena) | Improve Quick Access focus restoration using a shared dialog close handler after comparing native and explicit focus management | Tested Escape, Close button, backdrop clicks, keyboard navigation, and restoration of previous focus |
| 2026-12-07 | ChatGPT (Elena) | Make project card hidden tags accessible through an interactive popup consistent with member skill cards | Verified hover, touch, keyboard operation, translated labels, popup positioning, and navigation behavior |
| 2026-12-07 | ChatGPT (Elena) | Assist with Lighthouse accessibility review across Persian and English interfaces | Accessibility score of 100 on Home, Team, Projects, Project Details, and Blog in both languages |
| 2026-12-07 | ChatGPT (Elena) | Review final Git diffs, correct project card overflow settings, Persian team name spelling, and CSS line-clamp compatibility warning | Final lint reported zero warnings and errors; all 85 tests passed; production build and git diff --check passed |
| 2026-12-07 | ChatGPT (Elena) | Review the optional member availability change request, divide responsibilities among four members, and plan implementation dependencies | Compared task distribution with change request requirements and existing project architecture |
| 2026-12-07 | ChatGPT (Elena) | Create an isolated availability feature branch based on the bilingual branch to minimize conflicts with PR #35 | Verified branch history, clean working tree, and separation of feature commits |
| 2026-12-07 | ChatGPT (Elena) | Extend the Member type and shared member data with availability status and add Persian and English translation keys | Reviewed Git diffs; lint, build, and all 85 existing tests passed |
| 2026-12-07 | ChatGPT (Elena) | Implement a reusable AvailabilityBadge with conditional rendering, theme-aware styling, accessible markup, and five component tests | Reviewed component code and CSS; all 90 tests passed; lint and production build succeeded; temporary member card integration was restored |
| 2026-12-08 | ChatGPT (Elena) | Implement availability filtering and URL parameter validation using reusable TypeScript utilities | Added 14 unit tests covering valid and invalid parameters, filtering behavior, empty results, ordering, and data integrity |
| 2026-12-08 | ChatGPT (Elena) | Implement bilingual availability filter on the Team page with URL synchronization, result count, and empty-state handling | Verified filtering, URL updates, reload persistence, browser navigation, invalid parameters, and preservation of unrelated URL parameters |
| 2026-12-08 | ChatGPT (Elena) | Style the availability filter using existing theme variables and refine its accessible group markup and container outline | Manually checked English and Persian layouts, both themes, responsive widths, keyboard navigation, focus indicators, and final appearance |
| 2026-12-08 | ChatGPT (Elena) | Validate availability filter implementation and check compatibility with existing availability components | All 104 unit tests passed across 9 test files; lint reported zero warnings and errors; production build succeeded |
| 2026-12-08 | Cursor (Fateme) | Review `feat/pixelista-bilingual`; apply language before paint from localStorage in `index.html` (same pattern as theme) | Checked saved `en` reloads without RTL flash |
| 2026-12-08 | Cursor (Fateme) | Fix home hero alignment for LTR: `.hero-content { text-align: start }` | Checked Persian RTL and English LTR hero text |
| 2026-12-08 | Cursor (Fateme) | Link Kimia’s `pixelista-bilingual` post on `/team/kimia` via `members.ts` posts list | Opened `/team/kimia` and confirmed both posts |
| 2026-12-08 | Cursor (Fateme) | Sync bilingual meta description before paint and on language change (`index.html`, `i18n.ts`) | Checked FA default meta and EN after language switch/reload |
| 2026-12-08 | Cursor (Fateme) | Unify Clean Market project id as `clean-market` in `en.json`, search aliases, and tests | 85 unit tests + lint passed |
| 2026-12-08 | Cursor (Fateme) | Fix member print `text-align: start`; i18n footer GitHub/copyright/tagline | Checked print sidebar alignment and footer in FA/EN |
| 2026-12-08 | Cursor (Fateme) | Blog code blocks use `text-align: start` under LTR; shared `common.github` / `common.linkedin` labels | Checked blog code direction and social aria-labels in FA/EN |
| 2026-12-08 | Cursor (Fateme) | Align team availability filter URL with `/team?available=true|false` and update parse/serialize helpers + tests | Checked filter toggles, shareable URLs, and 107 unit tests |
| 2026-12-07 | ChatGPT | Improve project logo print appearance: add neutral backgrounds to project logos, a darker background for the white Finsweet logo, and keep blank print-page areas white | Tested Chrome print preview with Background graphics enabled; verified logo backgrounds and white blank page areas |
| 2026-12-08 | Cursor (Fateme) | Give the new print-logos article a unique slug (`print-project-logos`) and add FA/EN translations + Vania profile link | Opened `/blog/print-project-logos` and `/team/vania`; confirmed no slug clash with `css-print-styles` |
| 2026-12-08 | Cursor (Fateme) | Force light CSS variables in `@media print` so dark-mode print keeps readable contrast on white page background | Checked `/projects` print preview in dark theme; text contrast and logo backgrounds |
| 2026-12-08 | Cursor (Fateme) | Review `feat/member-card-availability`; confirm badge wiring on MemberCard/MemberPage and filter URL compatibility | Bugbot found no bugs; lint, 107 tests, and build passed |
| 2026-12-08 | Cursor (Fateme) | Update README Pull Requests table with PRs #33–#42 | Cross-checked titles, authors, and URLs against GitHub PR list |
| 2026-12-09 | ChatGPT (Elena) | Simplify the bilingual member card resume button label while preserving the PDF download label on member profile pages | Verified both languages, existing navigation behavior, and isolated translation changes |
| 2026-12-09 | ChatGPT (Elena) | Implement centralized scroll management for route transitions while preserving URL-based filters and browser history behavior | Manually verified header, footer, member, project, blog, and Quick Access navigation, filter changes, and Back/Forward restoration |
| 2026-12-09 | ChatGPT (Elena) | Extract scroll reset decision logic into a reusable utility and add eight regression tests | All 115 unit tests passed across 10 test files; lint reported zero warnings and errors; production build succeeded |
| 2026-12-09 | ChatGPT (Elena) | Improve header brand navigation with same-page scroll-to-top behavior, reduced-motion support, and preservation of modified clicks | Manual navigation and keyboard checks passed; all 115 tests, lint, production build, and Git whitespace checks passed |
| 2026-12-09 | ChatGPT (Elena) | Implement route-based code splitting using React.lazy and Suspense, with a bilingual accessible loading fallback | Verified all seven lazy-loaded routes, direct URLs, loading behavior under network throttling, and existing functionality |
| 2026-12-09 | ChatGPT (Elena) | Configure Vite Rolldown vendor chunk splitting to eliminate the production bundle size warning | Reduced the largest JavaScript chunk from 543.95 kB to 312.78 kB (42.50%); production build completed without warnings |
| 2026-12-09 | ChatGPT (Elena) | Integrate the latest navigation improvements from main and perform production regression testing | All 115 tests across 10 test files passed; lint reported zero warnings and errors; all 11 final manual checks passed |
| 2026-12-09 | ChatGPT (Elena) | Analyze Lighthouse reports and distinguish existing issues from potential performance regressions | Desktop scores: 100/95/100/100; mobile scores: 87/95/100/100 (Performance/Accessibility/Best Practices/SEO). Identified responsive image delivery, text contrast, keyboard focus, print image loading, and reload scroll restoration as separate follow-up improvements |
| 2026-12-09 | ChatGPT (Elena) | Implement route-aware keyboard focus management after destination content renders, including lazy-loaded routes | All 11 keyboard navigation checks passed; verified initial loading, URL-based filters, history navigation, and focus visibility |
| 2026-12-09 | ChatGPT (Elena) | Coordinate Quick Access dialog focus restoration with destination page focus management | Verified command selection, Escape dismissal, same-page selection, and cross-page navigation |
| 2026-12-09 | ChatGPT (Elena) | Convert the mobile navigation menu into an overlay and implement Escape key dismissal with focus restoration | All 17 mobile navigation checks passed; confirmed unchanged header height, document height, and scroll position when opening the menu |
| 2026-12-09 | ChatGPT (Elena) | Implement reload-specific scroll restoration using sessionStorage, URL validation, history entry keys, and content readiness checks | All 25 scroll restoration and navigation regression checks passed; verified repeated reloads, hard refresh, lazy-loaded pages, network throttling, and preservation of native Back/Forward behavior |
| 2026-12-09 | ChatGPT (Elena) | Add 22 automated tests for scroll restoration storage, validation, navigation conditions, and error handling | All 137 tests across 11 test files passed; lint reported zero warnings and errors; production build succeeded without chunk size warnings |
| 2026-12-08 | ChatGPT (vania)| Received step-by-step guidance for integrating the shared AvailabilityBadge component into my member profile page and understanding the related React code. | Checked both available and unavailable states, responsive layout, light mode, dark mode, and ran npm run build. |
| 2026-12-08 | ChatGPT (vania) | Received guidance on Git branches, staging, commits, pushing changes, creating pull requests, and understanding the team's review workflow. | Executed Git commands myself and checked branch status, commits, and pull request changes. |
| 2026-12-09 | ChatGPT (vania)| Received help identifying and correcting the LinkedIn profile URL in the members data file. | Updated the URL in src/data/members.ts, committed and pushed the change, and prepared a separate pull request. |
| 2026-12-08 | ChatGPT (vania) | Received guidance on understanding Git merge conflicts while applying stashed changes on a separate branch and safely aborting the conflicting operation. | Checked Git status, confirmed the working tree was clean, and preserved the stashed changes without modifying the main branch. |
| 2026-12-09 | Cursor (Fateme) | Review `perf/route-code-splitting`; fix reload scroll restore for lazy routes and close mobile menu on pathname change | Lint clean; 137 tests and build passed |
| 2026-12-03 | ChatGPT (Kimia) | Build Home page (`Home.tsx` / `Home.css`) with hero, team grid, and project cards | Checked Home rendering on desktop and mobile |
| 2026-12-03 | ChatGPT (Kimia) | Build bilingual Home with `useTranslation`, featured projects, and latest posts carousels | Checked hero, team links, project/post carousels |
| 2026-12-04 | ChatGPT (Kimia) | Build Header/Footer components and make Home responsive with palette updates | Checked header/footer and Home layout at different widths |
| 2026-12-05 | ChatGPT (Kimia) | Style Home hero/team/projects sections and add hamburger menu open/close behavior | Checked hover animation, responsive grid, and mobile menu |
| 2026-12-05 | ChatGPT (Kimia) | Add Kimia resume, social links, and Freshio project details | Checked links and project details display |
| 2026-12-06 | ChatGPT (Kimia) | Add Latest Posts section to the Home page | Checked section renders with post cards |
| 2026-12-06 | ChatGPT (Kimia) | Set up `i18n` with `en.json`, `fa.json`, and `i18n.ts` for site-wide translations | Checked translation loading and language switching |
| 2026-12-07 | ChatGPT (Kimia) | Write bilingual article about Pixelista i18n and add it to `posts.ts` | Checked post appears in blog list and renders correctly |
| 2026-12-08 | ChatGPT (Kimia) | Add availability status badge styling for collaboration states | Checked available and unavailable states |
| 2026-12-08 | ChatGPT (Kimia) | Remove "Engineer" from Vania role text on team/member content | Checked updated role display |
| 2026-12-09 | ChatGPT (Kimia) | Fix Vania resume section on Blog page and add Persian/English translation | Checked section rendering in both languages |
| 2026-12-09 | Cursor (Fateme) | Resolve `AI-USAGE.md` rebase conflict; restore valid 4-column rows for Kimia logs without dropping entries | Verified markdown table structure and preserved HEAD + Kimia content |
| 2026-12-09 | Cursor (Fateme) | Update README Pull Requests table with PRs #43–#52 | Cross-checked titles, authors, and URLs against GitHub PR list |
| 2026-12-09 | Cursor (Fateme) | Add PR #53 to the README pull request table | Matched title and URL to the GitHub PR |
| 2026-12-09 | Cursor (Fateme) | Simple mobile perf: keep original WebP quality; preload hero + fetchPriority | restored member images from git; lint/tests OK |
