# Contributing to Starlight Plugins

Thank you for your interest in contributing!

## Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/albertocavalcante/starlight-plugins.git
   cd starlight-plugins
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Build packages**
   ```bash
   bun run build
   ```

4. **Run tests**
   ```bash
   bun run test
   ```

## Workflow

1. Create a new branch from `main`
2. Make your changes
3. Run `bun run check` to ensure linting and formatting pass
4. Run `bun run test` to ensure tests pass
5. Submit a pull request

## Adding a New Plugin

1. Create a new directory under `packages/`:
   ```bash
   mkdir packages/my-plugin
   ```

2. Initialize with required files:
   ```
   packages/my-plugin/
   ├── src/
   │   └── index.ts
   ├── test/
   │   └── index.test.ts
   ├── package.json
   ├── tsconfig.json
   └── README.md
   ```

3. Use `@albertocavalcante/starlight-<name>` naming convention

4. Extend from `tsconfig.base.json`:
   ```json
   {
     "extends": "../../tsconfig.base.json",
     "compilerOptions": {
       "outDir": "./dist",
       "rootDir": "./src"
     },
     "include": ["src/**/*"]
   }
   ```

5. Add to docs navigation

## Code Style

- We use [Biome](https://biomejs.dev/) for linting and formatting
- Run `bun run check:fix` to auto-fix issues
- Use tabs for indentation
- Use single quotes for strings

## Commit Messages

Use clear, descriptive commit messages:
- `feat(sidebar-orphan-pages): add exclude patterns`
- `fix(docs): correct configuration example`
- `chore: update dependencies`

## Questions?

Open an issue or discussion on GitHub.
