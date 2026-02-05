# @albertocavalcante/starlight-sidebar-orphan-pages

[![CI](https://github.com/albertocavalcante/starlight-plugins/actions/workflows/ci.yml/badge.svg)](https://github.com/albertocavalcante/starlight-plugins/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)

A [Starlight](https://starlight.astro.build/) plugin that validates all MDX/MD pages in your documentation are included in the sidebar navigation.

Never accidentally leave documentation pages orphaned and unreachable again!

## Features

- Validates all pages in `content/docs` are referenced in the sidebar
- Supports explicit slugs, links, groups, and autogenerate directories
- Configurable exclusion patterns for drafts or intentionally hidden pages
- Clear error messages with actionable fixes
- Optionally fail the build on orphan pages (CI-friendly)

## Installation

### From GitHub Packages

Add to your `.npmrc`:
```
@albertocavalcante:registry=https://npm.pkg.github.com
```

Then install:
```bash
bun add @albertocavalcante/starlight-sidebar-orphan-pages
```

## Usage

Add the plugin to your Starlight configuration in `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightSidebarOrphanPages from '@albertocavalcante/starlight-sidebar-orphan-pages';

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [
        starlightSidebarOrphanPages(),
      ],
      sidebar: [
        { label: 'Guides', autogenerate: { directory: 'guides' } },
        {
          label: 'Reference',
          items: [
            { slug: 'reference/api' },
            { slug: 'reference/config' },
          ],
        },
      ],
    }),
  ],
});
```

## Configuration

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `failOnOrphans` | `boolean` | `true` | Fail the build when orphan pages are found |
| `exclude` | `string[]` | `[]` | Glob patterns to exclude from validation |
| `logLevel` | `'info' \| 'warn' \| 'error'` | `'info'` | Log level for plugin output |

### Example with all options

```js
starlightSidebarOrphanPages({
  // Fail the build if orphan pages are found (default: true)
  failOnOrphans: true,

  // Exclude certain files from validation
  exclude: [
    'drafts/**',      // Exclude all files in drafts directory
    '_*.mdx',         // Exclude files starting with underscore
    'internal/**',    // Exclude internal documentation
  ],

  // Control logging verbosity
  logLevel: 'info',  // 'info' | 'warn' | 'error'
})
```

## Example Output

### When all pages are in the sidebar

```
[starlight-sidebar-orphan-pages] Navigation validation results:
  Total doc files: 15
  In sidebar (explicit): 8
  Autogenerate directories: 2 (guides, reference)
  Skipped (homepage): 1
  Orphan pages: 0
[starlight-sidebar-orphan-pages] All pages are in the navigation!
```

### When orphan pages are found

```
[starlight-sidebar-orphan-pages] Navigation validation results:
  Total doc files: 15
  In sidebar (explicit): 6
  Autogenerate directories: 1 (guides)
  Skipped (homepage): 1

[starlight-sidebar-orphan-pages] ERROR: Found 2 orphan page(s) not in navigation:
  - tutorials/getting-started.mdx (slug: 'tutorials/getting-started')
  - advanced/custom-theme.mdx (slug: 'advanced/custom-theme')

To fix: Add these pages to the sidebar configuration in astro.config.mjs/ts
Either add them explicitly with { slug: "path/to/page" } or use autogenerate for their directory.

[starlight-sidebar-orphan-pages] Build failed: 2 orphan page(s) found
```

## How It Works

This plugin uses the Starlight plugin API to:

1. Access the sidebar configuration directly from your Starlight config (no regex parsing!)
2. Extract all referenced slugs from:
   - String shorthand: `'guides/intro'`
   - Slug objects: `{ slug: 'guides/intro' }`
   - Internal links: `{ link: '/guides/intro', label: 'Introduction' }`
   - Nested groups with `items` arrays
   - Autogenerate directories: `{ autogenerate: { directory: 'guides' } }`
3. Find all `.mdx` and `.md` files in `src/content/docs`
4. Compare and report any files not covered by the sidebar configuration

## Requirements

- Astro 5.0.0 or higher
- @astrojs/starlight 0.32.0 or higher

## License

MIT
