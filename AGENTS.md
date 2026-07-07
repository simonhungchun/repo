# AGENTS.md

## What this is

Vue Vben Admin v5 — a Vue 3 + Vite monorepo with three admin apps using different UI libraries (Ant Design Vue, Element Plus, Naive UI), plus a Nitro backend mock and a VitePress docs site.

## Prerequisites

- Node >=20.10.0, pnpm >=9.12.0 (enforced via `packageManager` field)
- `corepack enable` then `pnpm install`
- `postinstall` runs `pnpm -r run stub --if-present` — this builds all internal packages (`internal/*`, `scripts/*`) with unbuild stub mode. You must run `pnpm install` before any build/dev commands work.

## Key commands

| Task | Command |
| --- | --- |
| Dev (interactive picker) | `pnpm dev` |
| Dev (specific app) | `pnpm dev:antd`, `pnpm dev:ele`, `pnpm dev:naive` |
| Build all | `pnpm build` |
| Build specific app | `pnpm build:antd`, `pnpm build:ele`, `pnpm build:naive` |
| Lint | `pnpm lint` |
| Typecheck | `pnpm check:type` |
| Unit tests | `pnpm test:unit` (vitest, happy-dom) |
| E2E tests | `pnpm test:e2e` (playwright, runs via turbo) |
| Format | `pnpm format` |
| Full check | `pnpm check` (circular deps + dependency check + typecheck + cspell) |
| Clean install | `pnpm reinstall` |

## Verification order

`pnpm lint` → `pnpm check:type` → `pnpm test:unit`

CI runs these as separate jobs (see `.github/workflows/ci.yml`).

## Monorepo structure

```
apps/
  web-antd/        # Admin app using Ant Design Vue
  web-ele/         # Admin app using Element Plus
  web-naive/       # Admin app using Naive UI
  backend-mock/    # Nitro-based mock API server
packages/
  @core/           # Framework-agnostic SDK, UI components, composables
    base/          # Design tokens, icons, shared utils, types
    ui-kit/        # form-ui, layout-ui, menu-ui, popup-ui, shadcn-ui, tabs-ui
    composables/   # Vue composables
    preferences/   # User preference system
  effects/         # State management, layouts, plugins, request, access, common-ui
  constants/       # Shared constants
  icons/           # Icon components
  locales/         # i18n translation files
  preferences/     # Preference types/exports
  stores/          # Pinia stores
  styles/          # Shared CSS/Tailwind styles
  types/           # Shared TypeScript types
  utils/           # Shared utility functions
internal/          # Build tooling (not published)
  lint-configs/    # commitlint, eslint, prettier, stylelint configs
  vite-config/     # Shared Vite configuration
  tailwind-config/ # Shared Tailwind CSS + PostCSS config
  tsconfig/        # Shared TypeScript configs
  node-utils/      # Node.js utility functions
scripts/           # CLI tools
  turbo-run/       # Interactive turbo task runner (used by `pnpm dev`)
  vsh/             # Monorepo utilities (lint, check-circular, check-dep, code-workspace)
```

## App structure

Each app (`web-antd`, `web-ele`, `web-naive`) follows the same pattern:

- `src/main.ts` → `src/bootstrap.ts` → `src/app.vue`
- `#/*` imports map to `./src/*` via package.json `imports` field
- Environment files: `.env`, `.env.development`, `.env.production`, `.env.analyze`
- Vite config: `vite.config.mts` (uses shared `@vben/vite-config`)

## Gotchas

- **pnpm catalog**: Dependencies are version-pinned in `pnpm-workspace.yaml` catalog section, referenced as `"catalog:"` in package.json files. Don't add versions directly in package.json.
- **Internal packages use unbuild stub**: After modifying internal packages, they auto-rebuild in dev mode via the `stub` script. Full builds (`pnpm build`) do a real build.
- **Pre-commit hook**: Runs `pnpm vsh code-workspace --auto-commit` (updates workspace file) then `lint-staged`. Commit messages follow conventional commits enforced by commitlint.
- **Backend mock**: Runs on port 5555, used by e2e tests. Uses Nitro, not Vite.
- **Playground**: This is the e2e test app. Tests are in `playground/__tests__/e2e/`. Config at `playground/playwright.config.ts`.
- **Tailwind config**: Shared from `internal/tailwind-config/src/index.ts`. Each app imports it.
- **i18n**: Translation files at `packages/locales/src/langs/` and per-app `src/locales/langs/`. Source language: English, display: zh-CN.

## Commit conventions

Conventional commits (Angular style): `feat`, `fix`, `style`, `perf`, `refactor`, `revert`, `test`, `docs`, `chore`, `ci`, `types`, `wip`. Enforced by commitlint + czg.
