# AGENTS.md — Nudum Platform

> Read before writing or editing any code in this repository.

## What Nudum Is

Multilingual (Ar/En/Fr) modular SaaS platform for industrial, water, and utility facility operations. Ships as PWA and Android app. **Sector-agnostic** — never hardcode a real company name in mock data, seeds, or docs. Use `demo_tenant_*` style data.

## Source of Truth

| Topic | File |
|---|---|
| Architecture rules (binding, 24 principles) | `docs/04-architecture/architecture-principles.md` |
| Technical decisions | `docs/11-adr/ADR-*.md` |
| Design tokens (partial, WIP) | `apps/gateway/app/globals.css` |
| Shared Tailwind config | `packages/config/tailwind.config.js` |

`architecture-principles.md` wins if anything below contradicts it.

## Architecture Rules

1. **Product ecosystem, not a monolith.** Five independent products sharing only account, identity, and Core Platform: **محطتي (Mahattati)**, **جودتي (Jawdati — exact spelling)**, **أرشيفي (Archivi)**, **موردي (Mawaridi)**, plus **Gateway/Marketplace**. Each product has its own `apps/<product>-api` + `apps/<product>-web`, own `package.json`, own Dockerfile, own subdomain. Never merge two products into one module, router, or image. (Principle 3.)
2. **Public is an auth state, not a hosting location.** Public pages live inside each product's own app, not in the Gateway. (Principle 24.)
3. **Feature-to-product boundary.** If a capability could be sold and versioned independently, it is a new product — never a page bolted onto the Gateway. (Principle 22.)
4. **No secrets in source.** Environment variables or secrets manager only.

## What Exists vs What's Scaffold

| App | Stack | Status |
|---|---|---|
| `apps/core-api` | NestJS + TypeORM + PostgreSQL | **Built** — auth (register/verify/login/JWT), entitlements, billing abstraction (SATIM/Chargily stubs + webhook), migration |
| `apps/gateway` | Next.js 14 App Router + `next-intl` + Tailwind | **Built** — marketing pages, locale switcher (ar/en/fr), product teasers, auth redirect pages |
| `packages/api-client` | Axios | **Built** — typed client with auth interceptor, pre-configured per-product instances |
| `packages/entitlements-client` | Depends on api-client | **Built** — `EntitlementGuard` class |
| `packages/config` | tsconfig, tailwind, postcss | **Built** — shared base configs |
| `packages/ui-kit` | Radix UI deps declared | **Minimal** — only `cn()` helper exists, no components built yet |
| `apps/core-web` | React + Vite | **Scaffold only** — no source code |
| `apps/mahattati-*` | NestJS / React + Vite | **Scaffold only** — empty src |
| `apps/jawdati-*` | NestJS / React + Vite | **Scaffold only** — empty src |
| `apps/archivi-*` | NestJS / React + Vite | **Scaffold only** — empty src |
| `docs/DESIGN_SYSTEM.md` | — | **Does not exist yet** (referenced in AGENTS.md but not created) |
| `.github/workflows/` | — | **Empty** — no CI/CD pipelines exist yet |

## Key Commands

```bash
# Install (pnpm 9 required)
pnpm install

# Run everything in dev mode
pnpm dev

# Run a single app
pnpm --filter @nudum/gateway dev        # Next.js gateway on :3010
pnpm --filter @nudum/core-api dev        # NestJS core-api on :4000

# Build / lint / test all
pnpm build
pnpm lint
pnpm test

# Core-API migrations (TypeORM, CommonJS ts-node)
pnpm --filter @nudum/core-api migration:run
pnpm --filter @nudum/core-api migration:generate
```

**Port conventions** (from `.env.example`): core-api=4000, mahattati-api=4001, jawdati-api=4002, archivi-api=4003, gateway=3010.

## Repository Layout

```
apps/            — 9 apps (1 built NestJS, 1 built Next.js, 7 scaffolds)
packages/        — 4 shared packages (3 with code, ui-kit is minimal)
nudum-new/       — stale/alternate scaffold copy — do not edit; may be out of sync
docs/
  04-architecture/  architecture-principles.md
  11-adr/           ADR-0001 only (more pending)
```

## Migration Quirk

core-api uses `typeorm-ts-node-commonjs` (not `typeorm` directly) for migrations because its tsconfig emits CommonJS. If the DataSource path breaks, verify `src/database/data-source.ts` exports a `dataSource` or `AppDataSource` const.

## Build Order (do not build out of order)

1. ✅ Monorepo scaffold + core-api auth/entitlements/billing
2. ⬜ Mahattati end-to-end (API + Web + Docker + CI) — **next step**
3. ⬜ Extract `api-client` and `ui-kit` from Mahattati needs (not before)
4. ⬜ Jawdati, Archivi replicate the pattern
5. ⬜ Mawaridi (freemium — `EntitlementsService.grantMawaridiFreeTier()` already exists)
6. ⬜ CI/CD pipelines (none exist yet)

## When In Doubt

Ask: *"Could two products end up sharing a runtime, a database connection, or a deploy pipeline because of this change?"* If yes, stop and re-read Principle 3.
