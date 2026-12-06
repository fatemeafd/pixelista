# Pixelista

Team portfolio for the front-end bootcamp — members, projects, and blog posts.

**Demo:** https://pixelista-team.vercel.app/

**Repo:** https://github.com/fatemeafd/Pixelista

## Team

| Member | Contribution |
| --- | --- |
| Fateme Ahmadifard | Core app structure and routing, team/member flows, Docker + CI, and final project integration/refactors |
| Elena Momeni | Projects/search implementation, profile + resume updates, blog/test-related fixes |
| Kimia Rakei | Home page implementation and UI updates across shared components |
| Vania Ghorbani | Blog pages and post flow implementation |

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

## Pull Requests

| PR | Author | Title |
| --- | --- | --- |
| [#1](https://github.com/fatemeafd/Pixelista/pull/1) | Fateme | feat: header footer |
| [#2](https://github.com/fatemeafd/Pixelista/pull/2) | Fateme | feat: teams page |
| [#3](https://github.com/fatemeafd/Pixelista/pull/3) | Fateme | feat: make responsive & hamburger menu & member page |
| [#4](https://github.com/fatemeafd/Pixelista/pull/4) | Vania | feat: add blog pages |
| [#5](https://github.com/fatemeafd/Pixelista/pull/5) | Elena | feat(projects): implement search, filters, project details and command palette |
| [#6](https://github.com/fatemeafd/Pixelista/pull/6) | Kimia | feat: add Kimia portfolio projects |
| [#7](https://github.com/fatemeafd/Pixelista/pull/7) | Fateme | feat: add projects & posts section & not found page |
| [#8](https://github.com/fatemeafd/Pixelista/pull/8) | Kimia | feat: add Pixelistas home page |
| [#9](https://github.com/fatemeafd/Pixelista/pull/9) | Fateme | fix: fix App |
| [#10](https://github.com/fatemeafd/Pixelista/pull/10) | Fateme | chore: change fateme to Fateme |
| [#11](https://github.com/fatemeafd/Pixelista/pull/11) | Fateme | chore: update project demo |
| [#12](https://github.com/fatemeafd/Pixelista/pull/12) | Elena | fix(projects): align member slugs with team data |
| [#13](https://github.com/fatemeafd/Pixelista/pull/13) | Fateme | feat: add my projects details |
| [#14](https://github.com/fatemeafd/Pixelista/pull/14) | Fateme | chore: update project card |
| [#15](https://github.com/fatemeafd/Pixelista/pull/15) | Elena | feat(profile): add Elena's resume and update blog content |
| [#16](https://github.com/fatemeafd/Pixelista/pull/16) | Fateme | feat: docker |
| [#17](https://github.com/fatemeafd/Pixelista/pull/17) | Vania | feat: add Vania profile and Least Surprise project |
| [#18](https://github.com/fatemeafd/Pixelista/pull/18) | Fateme | fix: fix link to member project |
| [#19](https://github.com/fatemeafd/Pixelista/pull/19) | Fateme | chore: update read me |
| [#20](https://github.com/fatemeafd/Pixelista/pull/20) | Fateme | feat: add vercel & live url |
| [#21](https://github.com/fatemeafd/Pixelista/pull/21) | Fateme | chore: update home project card & and blog |
| [#22](https://github.com/fatemeafd/Pixelista/pull/22) | Fateme | feat: add why react router blog |
| [#23](https://github.com/fatemeafd/Pixelista/pull/23) | Fateme | feat: why nginx blog |
| [#24](https://github.com/fatemeafd/Pixelista/pull/24) | Fateme | chore: update posts |
| [#25](https://github.com/fatemeafd/Pixelista/pull/25) | Fateme | pref: optimize performance |
| [#26](https://github.com/fatemeafd/Pixelista/pull/26) | Fateme | pref: optimize seo performance |
| [#27](https://github.com/fatemeafd/Pixelista/pull/27) | Fateme | feat: add dark theme |
| [#28](https://github.com/fatemeafd/Pixelista/pull/28) | Fateme | chore: update member card |
| [#29](https://github.com/fatemeafd/Pixelista/pull/29) | Elena | feat(blog): improve article typography and add technical articles |
| [#30](https://github.com/fatemeafd/Pixelista/pull/30) | Kimia | feat: add completed resume and PDF |
| [#31](https://github.com/fatemeafd/Pixelista/pull/31) | Fateme | chore: update styles |
