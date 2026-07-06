# AGENTS.md — Nudum Platform

> **Read this file before writing, editing, or generating any code in this repository.**
> This applies to every AI agent (Antigravity, Claude, or any other tool) and every human contributor.

## What Nudum Is

Nudum is a multilingual (Ar/En/Fr) modular SaaS platform for managing industrial, water, and utility facility operations. It ships as a PWA and Android app. It is **sector-agnostic**: any industrial, water/utility, energy, or desalination organization is a valid client — never assume or hardcode a specific real company name in mock data, seeds, examples, or documentation (see `docs/04-architecture/architecture-principles.md`, Lessons Learned).

## Source of Truth

| Topic | File |
|---|---|
| Architecture rules (binding, 24 principles) | `docs/04-architecture/architecture-principles.md` |
| Design tokens, components, accessibility | `docs/DESIGN_SYSTEM.md` |
| Individual technical decisions | `docs/11-adr/ADR-XXXX-*.md` |

If anything below ever contradicts `architecture-principles.md`, the principles file wins — update this table, don't silently diverge.

## Non-Negotiable Rules

1. **Product Ecosystem, not a monolith.** Nudum is five independent products sharing only account, identity, and Core Platform: **محطتي (Mahattati)**, **جودتي (Jawdati — always this exact spelling)**, **أرشيفي (Archivi)**, **موردي (Mawaridi)**, plus the Core **Marketplace/Shell**. Each has its own `apps/<product>-api` + `apps/<product>-web`, its own `package.json`, its own Dockerfile, its own CI workflow, its own subdomain. Never merge two products into one `AppModule`, one router, or one Docker image. Full detail: Principle 3.
2. **Public is an auth state, not a hosting location.** A product's public pages live inside that product's own app, not inside the root Public Gateway. Principle 24.
3. **Feature-to-product boundary.** If a new capability could be sold and versioned on its own, it is a new product — never a page bolted onto the Shell. Principle 22.
4. **No secrets in source.** Ever. Environment variables or a secrets manager only. (A hardcoded JWT secret in an earlier prototype is documented as a cautionary lesson — do not repeat it.)
5. **No real company names in mock/demo data.** Use generic `demo_tenant_*` style data only.
6. **Antigravity IDE compatibility.** Prefer standard Node/TypeScript tooling (pnpm, Turborepo, NestJS, Vite/React) that runs cleanly from a terminal — avoid anything requiring an unusual local toolchain.

## Tech Stack (current)

| Layer | Choice | ADR |
|---|---|---|
| Monorepo tooling | pnpm workspaces + Turborepo | ADR-0001 |
| Backend (per product) | NestJS + TypeScript | — |
| Frontend (per product) | React + Vite | — |
| Database | PostgreSQL, schema-per-tenant | — |
| Cache | Redis | — |
| Auth | JWT (Core-issued) + short-lived SSO tokens for product handoff | — |
| Payments | SATIM / Chargily (local), Stripe planned (international) | — |

## Repository Layout

```
apps/
  core-api/        core-web/        ← Auth, Entitlements, Billing, Marketplace/Shell
  mahattati-api/    mahattati-web/  ← independent product
  jawdati-api/      jawdati-web/    ← independent product
  archivi-api/      archivi-web/    ← independent product
  (mawaridi-api/    mawaridi-web/   ← added when this product starts)
packages/
  api-client/       shared typed client for calling product/Core APIs
  ui-kit/           shared design-system components (see docs/DESIGN_SYSTEM.md)
  entitlements-client/  shared EntitlementGuard used by every product API
  config/           shared tsconfig/eslint/tailwind base configs
docs/
  04-architecture/  architecture-principles.md
  11-adr/           ADR-0001, ADR-0002, ...
  DESIGN_SYSTEM.md
```

## Build Order (do not build out of this order)

1. Monorepo scaffolding (this file + workspace config) — done.
2. `core-api` / `core-web`: Auth + Entitlements + Billing stub only. Nothing else.
3. One reference product end-to-end (Mahattati first) — API + Web + Docker + CI.
4. Extract `packages/api-client` and `packages/ui-kit` from what Mahattati actually needed (not before).
5. Replicate the pattern to Jawdati and Archivi.
6. Marketplace / Public Gateway (teaser pages linking to each product, per Principle 24).
7. Mawaridi (freemium entitlement model — see Principle 23).
8. Infrastructure hardening (Kubernetes, advanced CI/CD) — last, once something real is deployed.

## When In Doubt

Ask: *"Could two products end up sharing a runtime, a database connection, or a deploy pipeline because of this change?"* If yes, stop and re-read Principle 3.
