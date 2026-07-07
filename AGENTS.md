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

## 代码提交规范

**重要**: 不要擅自提交代码！必须经过用户确认后才能执行 `git commit`。提交代码前需要：

1. 向用户展示修改内容
2. 等待用户明确确认
3. 仅在用户主动发起或明确授权时才可提交

## 业务API接口文档

- **Swagger文档地址**: http://gxcah.com:8077/swagger/index.html
- **API基础路径**: `/v1`
- **认证方式**: JWT Token（通过 `Authorize` 按钮配置）

### 主要API模块

| 模块                             | 说明                           |
| -------------------------------- | ------------------------------ |
| Login (认证)                     | 登录、注册、用户信息、退出登录 |
| Staff (用户管理)                 | 用户CRUD、角色设置、启用禁用   |
| Role (角色管理)                  | 角色CRUD、权限设置             |
| Menu (菜单管理)                  | 菜单树、权限菜单               |
| store (门店管理)                 | 门店CRUD、门店详情             |
| Equipment (设备管理)             | 设备CRUD、设备参数             |
| Organizationstructure (组织架构) | 组织机构CRUD                   |
| AlarmInformation (报警信息)      | 报警详情、报警记录             |
| RealtimeTest (实时数据)          | 设备实时数据、历史数据         |
| OnlineDevice (在线设备)          | 设备统计、设备定位             |
| Acceptance (验收单)              | 验收单管理                     |
| StoreInstallation (安装管理)     | 安装信息、设备图片             |
| Notification (通知)              | 待办事项、通知消息             |
| Sse (SSE)                        | 实时消息推送                   |

### 常用接口示例

- 登录: `POST /v1/auth/login`
- 获取用户信息: `GET /v1/auth/userinfo`
- 获取菜单: `GET /v1/Menu2/getmenubystaff`
- 门店列表: `POST /v1/store/Getstore`
- 设备列表: `GET /v1/device-parameter/GetAllEquipment`
