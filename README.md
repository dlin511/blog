# Engineering Notes (`dlin511/blog`)

Personal engineering and architecture blog built with [Astro](https://astro.build/), Markdown/MDX, and [Mermaid](https://mermaid.js.org/).

## Local Development

Astro 7 requires Node `>=22.23.4`. Run `fnm use` in this directory to pick up `.node-version`, then:

```bash
npm install
npm run dev
```

Build the production site into `dist/`:

```bash
npm run build
npm run preview
```

## Writing a Post

Create a `.md` or `.mdx` file in `src/content/blog/<slug>.md` with the required frontmatter:

```markdown
---
title: 'Your Architecture Post Title'
description: 'One-line summary.'
pubDate: 'Dec 20 2026'
---

Post content here...
```

Optional frontmatter fields defined in `src/content.config.ts`:
- `updatedDate` — displays a "Last updated on" line under the publish date.
- `heroImage` — relative path to an image in `src/assets/`.

## Mermaid Diagrams

Add fenced `mermaid` code blocks in any `.md` or `.mdx` post. They are rendered client-side via `mermaid` in `src/layouts/BlogPost.astro` (no headless browser required in CI):

````markdown
```mermaid
flowchart LR
  A[Client] --> B[Service]
  B --> C[(Database)]
```
````

## Deployment (GitHub Pages)

The site is currently configured for GitHub Pages at `https://dlin511.github.io/blog`:

- `.github/workflows/deploy.yml` builds `dist/` and deploys to GitHub Pages on every push to `main`.
- **Private repo note:** GitHub Pages on a private repository requires GitHub Pro, Team, or Enterprise. If you are on a free plan, either make the repository public when ready to publish or connect it to Cloudflare Pages / Vercel (build command: `npm run build`, output directory: `dist`).

### Switching to a Custom Domain or Root Site Later

1. Update `site` in `astro.config.mjs` (for example, `'https://blog.example.com'` or `'https://dlin511.github.io'`).
2. Remove `base: '/blog'` from `astro.config.mjs`. (`withBase(...)` in `src/consts.ts` will automatically resolve paths relative to `/`.)
