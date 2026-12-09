# Pixelista

Team portfolio for the front-end bootcamp — members, projects, and blog posts.

**Demo:** https://pixelista-team.vercel.app/

**Repo:** https://github.com/fatemeafd/Pixelista

## Team

| Member            | Contribution                                                                                                                                                                                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fateme Ahmadifard | Core app structure and routing, team/member flows, Docker + CI, and final project integration/refactors                                                                                                                                                         |
| Elena Momeni      | Projects listing and detail pages, search and filters, URL state management, multilingual search normalization, global command palette, unit tests, blog typography and content, profile and resume updates, and responsive keyboard accessibility improvements |
| Kimia Rakei       | Home page implementation and UI updates across shared components                                                                                                                                                                                                |
| Vania Ghorbani    | Blog pages and post flow implementation                                                                                                                                                                                                                         |

### Changed files by member (from merged PRs)

- **Fateme Ahmadifard**: `src/App.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/MemberCard.tsx`, `src/components/Toast.tsx`, `src/pages/Team.tsx`, `src/pages/MemberPage.tsx`, `src/pages/NotFound.tsx`, `src/pages/Home.tsx`, `src/data/members.ts`, `src/data/projects.ts`, `Dockerfile`, `nginx.conf`, `.github/workflows/ci.yml`, `README.md`
- **Elena Momeni**: `src/pages/Projects.tsx`, `src/pages/ProjectDetails.tsx`, `src/components/ProjectFilters.tsx`, `src/components/CommandPalette.tsx`, `src/utils/filterProjects.ts`, `src/utils/matchesSearch.ts`, `src/utils/normalizeText.ts`, `src/data/projects.ts`, `src/data/members.ts`, `src/data/posts.ts`, `public/resumes/Elena-Momeni.pdf`
- **Kimia Rakei**: `src/pages/Home.tsx`, `src/pages/Home.css`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/MemberCard.css`, `src/data/members.ts`, `src/pages/Projects.tsx`, `src/pages/ProjectDetails.tsx`
- **Vania Ghorbani**: `src/pages/Blog.tsx`, `src/pages/BlogPost.tsx`, `src/components/BlogCard.tsx`, `src/pages/Blog.css`, `src/pages/BlogPost.css`, `src/data/posts.ts`, `src/types/post.ts`

## Stack

- React 19 + TypeScript
- Vite
- React Router
- Vitest + Oxlint
- Docker (multi-stage) + nginx
- GitHub Actions

## Features

- Responsive team portfolio with mobile and desktop layouts.
- Individual member profiles with skills, experience, projects, blog posts, and resume downloads.
- Project listing with reusable project cards.
- Dedicated project detail pages with descriptions, problems, solutions, technologies, lessons learned, contributors, and external links.
- Project search with team-member and tag filters.
- URL-based search and filter state.
- Persian and English search normalization.
- Global command palette for quick navigation.
- Technical blog posts with formatted headings and LTR code blocks.
- Print-friendly member profiles and resume printing.
- Persistent light and dark themes.
- Keyboard navigation and visible focus indicators.
- Custom 404 page.
- Docker containerization and GitHub Actions CI.

## Pages

| Route           | Description    |
| --------------- | -------------- |
| `/`             | Home           |
| `/team`         | Team list      |
| `/team/:slug`   | Member detail  |
| `/projects`     | Projects list  |
| `/projects/:id` | Project detail |
| `/blog`         | Blog list      |
| `/blog/:slug`   | Blog post      |
| `*`             | 404            |

## Project search and filters

The projects page supports three combinable filters:

| Filter   | Description                                                                   |
| -------- | ----------------------------------------------------------------------------- |
| `q`      | Free-text search across project content, technologies, tags, and team members |
| `member` | Filter projects by team member                                                |
| `tag`    | Filter projects by an exact tag                                               |

Search includes project titles, descriptions, problems, solutions, lessons learned, tools, tags, member names, and member slugs.

All active filters must match for a project to appear in the results. The page also displays the result count, an empty state, and a clear-filters button.

### URL state management

Search and filter values are synchronized with URL query parameters using React Router's `useSearchParams`.

Examples:

- `/projects?q=react`
- `/projects?member=elena`
- `/projects?q=react&member=elena`
- `/projects?q=react&member=elena&tag=React`

This allows users to share filtered results, reload the page without losing filters, and use browser back and forward navigation.

Empty filter parameters are removed from the URL. Subsequent search edits replace the current history entry to avoid creating a separate browser history entry for every search update.

Project detail pages also preserve the search parameters when returning to the projects list.

### Multilingual search normalization

Search supports Persian and English text through reusable normalization and matching utilities.

The normalization process includes:

- Unicode NFKC normalization.
- Case-insensitive English matching.
- Conversion of Arabic letter variants to their Persian equivalents.
- Removal of Arabic diacritics and elongation characters.
- Normalization of Persian and Arabic digits.
- Handling of zero-width joiners and non-joiners.
- Normalization of repeated whitespace.

The matching utility supports multi-word queries and whitespace-insensitive matching.

Related utilities:

- `src/utils/normalizeText.ts`
- `src/utils/matchesSearch.ts`
- `src/utils/filterProjects.ts`

## Global command palette

The command palette provides quick navigation to pages, team members, and projects from anywhere in the application.

It can be opened using the search button in the header or a keyboard shortcut.

| Shortcut                  | Action                                                                 |
| ------------------------- | ---------------------------------------------------------------------- |
| `Ctrl + K`                | Open the command palette on Windows/Linux                              |
| `Cmd + K`                 | Open the command palette on macOS                                      |
| `Arrow Down` / `Arrow Up` | Navigate search results                                                |
| `Enter`                   | Select a focused result or open the first result from the search input |
| `Escape`                  | Close the command palette                                              |
| `Tab` / `Shift + Tab`     | Navigate interactive controls                                          |

The command palette uses a native HTML dialog, automatically focuses the search input when opened, and supports keyboard navigation, backdrop dismissal, and an empty-results state.

## Responsive design and accessibility

The interface supports Persian right-to-left content and responsive layouts for mobile and desktop screens.

Accessibility and responsive design improvements include:

- Responsive hamburger navigation.
- Keyboard-accessible links, buttons, and form controls.
- Visible, theme-aware keyboard focus indicators.
- Accessible search inputs and filter labels.
- Screen-reader announcements for project result counts.
- Native dialog semantics for the command palette.
- Improved header spacing on narrow mobile screens.
- Project detail button text contrast in both light and dark themes.

The header layout and keyboard focus indicators have been manually tested at viewport widths as small as 320px.

## Dark mode

The header button switches the site between light and dark. The choice is saved in `localStorage` as `pixelista-theme`.

A short script in `index.html` reads that value before React loads and sets `data-theme="dark"` on `<html>`. The page stays dark after reload, without flashing light first. Dark colors reuse the CSS variables in `src/index.css`.

## Local setup

```bash
npm ci
npm run dev
```

| Command         | Purpose          |
| --------------- | ---------------- |
| `npm run lint`  | Oxlint           |
| `npm run test`  | Vitest           |
| `npm run build` | Production build |

## Testing

The project uses Vitest for unit testing and Oxlint for static code analysis.

### Unit tests

| Test file                  |  Tests | Tested functionality                              |
| -------------------------- | -----: | ------------------------------------------------- |
| `normalizeText.test.ts`    |     10 | Persian and English text normalization            |
| `matchesSearch.test.ts`    |     10 | Search matching behavior                          |
| `filterProjects.test.ts`   |     20 | Project search and filtering logic                |
| `parseBlogContent.test.ts` |      8 | Blog content parsing and fenced code blocks       |
| **Total**                  | **48** | **Search, filtering, and blog content utilities** |

Run all unit tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

### Quality checks

```bash
npm run lint
npm run test
npm run build
```

The production build includes TypeScript compilation followed by the Vite build.

### Manual testing

The interface has also been manually tested for:

- Project search and combined filters.
- URL state persistence and browser navigation.
- Project detail navigation and external links.
- Command palette keyboard interactions.
- Responsive layouts, including 320px mobile screens.
- Light and dark themes.
- Keyboard focus visibility.
- Resume downloads and portfolio hyperlinks.
- Blog headings and fenced code-block rendering.
- Resume print preview and print-friendly layouts.
- Member skills popup keyboard, hover, and touch interactions.

## Docker

```bash
docker build -t pixelista .
docker run --rm -p 8080:80 pixelista
```

Open http://localhost:8080

## CI

On push/PR (`.github/workflows/ci.yml`):

1. `npm ci`
2. `npm run lint`
3. `npm run test`
4. `npm run build`
5. `docker build`

## AI-assisted development

AI tools, including Cursor and ChatGPT, were used to support implementation, debugging, code review, testing, and documentation.

Meaningful AI-assisted contributions are recorded in [AI-USAGE.md](./AI-USAGE.md), including the date, tool, task, and manual verification.

AI-assisted changes are reviewed and verified by team members before integration.

## Pull Requests

| PR                                                    | Author | Title                                                                          |
| ----------------------------------------------------- | ------ | ------------------------------------------------------------------------------ |
| [#1](https://github.com/fatemeafd/Pixelista/pull/1)   | Fateme | feat: header footer                                                            |
| [#2](https://github.com/fatemeafd/Pixelista/pull/2)   | Fateme | feat: teams page                                                               |
| [#3](https://github.com/fatemeafd/Pixelista/pull/3)   | Fateme | feat: make responsive & hamburger menu & member page                           |
| [#4](https://github.com/fatemeafd/Pixelista/pull/4)   | Vania  | feat: add blog pages                                                           |
| [#5](https://github.com/fatemeafd/Pixelista/pull/5)   | Elena  | feat(projects): implement search, filters, project details and command palette |
| [#6](https://github.com/fatemeafd/Pixelista/pull/6)   | Kimia  | feat: add Kimia portfolio projects                                             |
| [#7](https://github.com/fatemeafd/Pixelista/pull/7)   | Fateme | feat: add projects & posts section & not found page                            |
| [#8](https://github.com/fatemeafd/Pixelista/pull/8)   | Kimia  | feat: add Pixelistas home page                                                 |
| [#9](https://github.com/fatemeafd/Pixelista/pull/9)   | Fateme | fix: fix App                                                                   |
| [#10](https://github.com/fatemeafd/Pixelista/pull/10) | Fateme | chore: change fateme to Fateme                                                 |
| [#11](https://github.com/fatemeafd/Pixelista/pull/11) | Fateme | chore: update project demo                                                     |
| [#12](https://github.com/fatemeafd/Pixelista/pull/12) | Elena  | fix(projects): align member slugs with team data                               |
| [#13](https://github.com/fatemeafd/Pixelista/pull/13) | Fateme | feat: add my projects details                                                  |
| [#14](https://github.com/fatemeafd/Pixelista/pull/14) | Fateme | chore: update project card                                                     |
| [#15](https://github.com/fatemeafd/Pixelista/pull/15) | Elena  | feat(profile): add Elena's resume and update blog content                      |
| [#16](https://github.com/fatemeafd/Pixelista/pull/16) | Fateme | feat: docker                                                                   |
| [#17](https://github.com/fatemeafd/Pixelista/pull/17) | Vania  | feat: add Vania profile and Least Surprise project                             |
| [#18](https://github.com/fatemeafd/Pixelista/pull/18) | Fateme | fix: fix link to member project                                                |
| [#19](https://github.com/fatemeafd/Pixelista/pull/19) | Fateme | chore: update read me                                                          |
| [#20](https://github.com/fatemeafd/Pixelista/pull/20) | Fateme | feat: add vercel & live url                                                    |
| [#21](https://github.com/fatemeafd/Pixelista/pull/21) | Fateme | chore: update home project card & and blog                                     |
| [#22](https://github.com/fatemeafd/Pixelista/pull/22) | Fateme | feat: add why react router blog                                                |
| [#23](https://github.com/fatemeafd/Pixelista/pull/23) | Fateme | feat: why nginx blog                                                           |
| [#24](https://github.com/fatemeafd/Pixelista/pull/24) | Fateme | chore: update posts                                                            |
| [#25](https://github.com/fatemeafd/Pixelista/pull/25) | Fateme | pref: optimize performance                                                     |
| [#26](https://github.com/fatemeafd/Pixelista/pull/26) | Fateme | pref: optimize seo performance                                                 |
| [#27](https://github.com/fatemeafd/Pixelista/pull/27) | Fateme | feat: add dark theme                                                           |
| [#28](https://github.com/fatemeafd/Pixelista/pull/28) | Fateme | chore: update member card                                                      |
| [#29](https://github.com/fatemeafd/Pixelista/pull/29) | Elena  | feat(blog): improve article typography and add technical articles              |
| [#30](https://github.com/fatemeafd/Pixelista/pull/30) | Kimia  | feat: add completed resume and PDF                                             |
| [#31](https://github.com/fatemeafd/Pixelista/pull/31) | Fateme | chore: update styles                                                           |
| [#32](https://github.com/fatemeafd/pixelista/pull/32) | Vania  | feat: add Vania profile, resume, print styles and blog post                |
| [#33](https://github.com/fatemeafd/pixelista/pull/33) | Elena  | fix: improve UI accessibility and update project documentation             |
| [#34](https://github.com/fatemeafd/pixelista/pull/34) | Fateme | chore: update my resume                                                    |
| [#35](https://github.com/fatemeafd/pixelista/pull/35) | Kimia  | feat: Pixelista bilingual                                                  |
| [#36](https://github.com/fatemeafd/pixelista/pull/36) | Elena  | feat(members): add shared availability foundation                          |
| [#37](https://github.com/fatemeafd/pixelista/pull/37) | Vania  | fix: project logos print appearance and add documentation                  |
| [#39](https://github.com/fatemeafd/pixelista/pull/39) | Vania  | feat: add availability badge to member profile                             |
| [#40](https://github.com/fatemeafd/pixelista/pull/40) | Fateme | feat: member availability data                                             |
| [#41](https://github.com/fatemeafd/pixelista/pull/41) | Elena  | feat(team): add bilingual availability filter with URL state               |
| [#42](https://github.com/fatemeafd/pixelista/pull/42) | Kimia  | feat: member card availability                                             |
| [#43](https://github.com/fatemeafd/pixelista/pull/43) | Fateme | chore: update logs                                                         |
| [#44](https://github.com/fatemeafd/pixelista/pull/44) | Kimia  | chore: remove Engineer from role text                                      |
| [#45](https://github.com/fatemeafd/pixelista/pull/45) | Kimia  | chore: update README                                                       |
| [#46](https://github.com/fatemeafd/pixelista/pull/46) | Elena  | fix: improve UI labels and navigation scroll behavior                      |
| [#47](https://github.com/fatemeafd/pixelista/pull/47) | Kimia  | chore: change UI/UX                                                        |
| [#48](https://github.com/fatemeafd/pixelista/pull/48) | Vania  | fix: update Vania LinkedIn URL                                             |
| [#49](https://github.com/fatemeafd/pixelista/pull/49) | Vania  | docs: update AI usage log                                                  |
| [#50](https://github.com/fatemeafd/pixelista/pull/50) | Elena  | perf: optimize code splitting and improve route navigation                 |
| [#51](https://github.com/fatemeafd/pixelista/pull/51) | Kimia  | feat: Pixelista AI usage                                                   |
| [#52](https://github.com/fatemeafd/pixelista/pull/52) | Kimia  | chore: update AI                                                           |
| [#53](https://github.com/fatemeafd/pixelista/pull/53) | Fateme | perf: increase performance                                                 |
