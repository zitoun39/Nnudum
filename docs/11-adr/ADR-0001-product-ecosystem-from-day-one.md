---
title: "ADR-0001 — Product Ecosystem from Day One"
status: Accepted
owner: Abdelhak Zitoun
last-updated: 2026-07-06
category: ADR
references:
  - docs/04-architecture/architecture-principles.md
---

# ADR-0001 — Product Ecosystem from Day One

> **Status**: Accepted — 2026-07-06

## Context

This is a clean restart of the Nudum codebase. Three prior prototypes (internally referenced as `nudum`, `testnudum`, and `nudum-platform`) each independently converged on a single-application, multi-page structure before being corrected — the pattern is documented in detail in `architecture-principles.md`'s "History & Lessons Learned" section. Rebuilding from scratch is an opportunity to start directly with the corrected architecture instead of repeating the monolith-then-migrate path.

## Decision

> **Nudum is built as a Product Ecosystem from the first commit.** There is no Modular Monolith phase to migrate away from later.

Each of Mahattati, Jawdati, Archivi, and (later) Mawaridi is its own application under `apps/<product>-api` and `apps/<product>-web`, with its own `package.json`, Docker image, CI workflow, and eventual subdomain, from the moment it is first scaffolded — not refactored into that shape after the fact.

Core Platform (`apps/core-api` / `apps/core-web`) owns Auth, Entitlements, Billing, and the Marketplace/Shell only, and is built first, before any business-module product, per the Build Order in `AGENTS.md`.

Monorepo tooling (pnpm workspaces + Turborepo) is used for developer convenience only — it does not imply shared runtimes. See Architecture Principle 3's "Pragmatic implementation note."

## Consequences

- No migration ADR will ever be needed for this decision — there is nothing to migrate away from.
- Every future product added to Nudum follows this same scaffold from its own first commit (Principle 22: Feature-to-Product Boundary).
- Full rules, the domain/subdomain topology, and the Mawaridi/Marketplace distinctions are defined in `architecture-principles.md` and are binding on this ADR; this ADR records the decision to apply them from day one rather than re-deriving them.
