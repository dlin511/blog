---
title: 'Hello, Architecture'
description: 'Starter post verifying Markdown, TypeScript code blocks, and Mermaid diagrams.'
pubDate: 'Dec 20 2026'
---

This starter post confirms that Markdown rendering, syntax highlighting, and Mermaid diagrams all build cleanly.

## Writing Code

```ts
export interface PostMeta {
	title: string;
	description: string;
	pubDate: Date;
	updatedDate?: Date;
}
```

## Drawing Architecture Diagrams

Any fenced `mermaid` block renders client-side as an SVG diagram:

```mermaid
flowchart LR
	Author[Markdown / MDX Post] --> Astro[Astro Static Build]
	Astro --> Pages[GitHub Pages]
	Pages --> Reader[Browser + Mermaid SVG]
```

Replace this post—or add a new `.md`/`.mdx` file in `src/content/blog/`—when your first architectural finding is ready.
