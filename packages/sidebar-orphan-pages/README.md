# @albertocavalcante/starlight-sidebar-orphan-pages

A [Starlight](https://starlight.astro.build/) plugin that validates all MDX/MD pages in your documentation are included in the sidebar navigation.

## Features

- Detects "orphan" pages not referenced in the sidebar
- Fails the build (or warns) when orphan pages are found
- Supports all Starlight sidebar patterns:
  - String slugs
  - Object with `slug` property
  - Object with `link` property
  - `autogenerate` directories
  - Nested groups
- Configurable exclude patterns

## Installation

```bash
bun add @albertocavalcante/starlight-sidebar-orphan-pages
```

## Usage

```js
// astro.config.mjs
import starlight from '@astrojs/starlight';
import starlightSidebarOrphanPages from '@albertocavalcante/starlight-sidebar-orphan-pages';
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [
        starlightSidebarOrphanPages({
          failOnOrphans: true,  // default: true
          exclude: ['drafts/**', '_*'],  // optional
          logLevel: 'info',  // 'info' | 'warn' | 'error'
        }),
      ],
      sidebar: [
        { label: 'Guides', autogenerate: { directory: 'guides' } },
        { slug: 'reference/api', label: 'API Reference' },
      ],
    }),
  ],
});
```

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `failOnOrphans` | `boolean` | `true` | Fail the build when orphan pages are found |
| `exclude` | `string[]` | `[]` | Glob patterns to exclude from validation |
| `logLevel` | `'info' \| 'warn' \| 'error'` | `'info'` | Control output verbosity |

## Automatic Exclusions

The plugin automatically excludes:
- `index.mdx` / `index.md` (homepage)
- `404.mdx` / `404.md` (error page)

## License

MIT
