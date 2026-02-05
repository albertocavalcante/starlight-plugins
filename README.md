# Starlight Plugins

A monorepo of plugins for [Astro Starlight](https://starlight.astro.build/) documentation sites.

## Packages

| Package | Description | Version |
|---------|-------------|---------|
| [`@albertocavalcante/starlight-sidebar-orphan-pages`](./packages/sidebar-orphan-pages) | Validate all content pages are in sidebar navigation | ![npm](https://img.shields.io/npm/v/@albertocavalcante/starlight-sidebar-orphan-pages) |

## Quick Start

```bash
# Install a plugin
bun add @albertocavalcante/starlight-sidebar-orphan-pages
```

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
        starlightSidebarOrphanPages(),
      ],
    }),
  ],
});
```

## Development

```bash
# Install dependencies
bun install

# Build all packages
bun run build

# Run tests
bun run test

# Lint and format
bun run check:fix

# Start docs dev server
bun run docs:dev
```

## Project Structure

```
starlight-plugins/
├── packages/
│   └── sidebar-orphan-pages/    # Orphan page detection plugin
├── docs/                        # Unified documentation site
├── biome.json                   # Shared linting config
├── tsconfig.base.json           # Shared TypeScript config
├── turbo.json                   # Turborepo task config
└── package.json                 # Workspace root
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

MIT
