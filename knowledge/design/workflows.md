# Design: Workflows

**Purpose:** What runs when: one overview table of triggers, then one section per trigger. Field-level effects live in [design/data.md](data.md); tool responsibilities in [design/tools.md](tools.md).

## Overview

| Trigger                           | Tool                     | Action                                                                                   | Outcome                                             |
| --------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Manual run                        | Commons Registry Indexer | `npm run indexer:refresh` — full rebuild, files only                                     | `data/*.json` refreshed                             |
| Push to a managed repository      | Commons Registry Indexer | `npm run indexer:refresh:repository -- <canonical>` — allowlist check, then full rebuild | Views refreshed without human memory                |
| Scheduled backstop                | Commons Registry Indexer | `npm run indexer:refresh:scheduled` — periodic full refresh                              | Catches anything dispatch missed                    |
| Registering a new repository      | human                    | Reviewed edit to `$REGISTRY/config/repositories.json`.                                   | Repository becomes managed                          |
| Pre-commit in a source repository | Commons Registry Peer    | Read-only validation of source records and manifests                                     | Errors block; advisory relationship warnings do not |
| Pre-commit in a monorepo          | Commons Registry Peer    | Validate dependencies and planning links                                                 | Commit gated on consistency                         |
| Commit in `registry`              | repository lint hook     | Format views, schemas, knowledge                                                         | Published files stay canonical                      |

## Manual Refresh

`npm run indexer:refresh` runs `commons-indexer-cli refresh` over the full allowlist. Every trigger rebuilds all five views in one deterministic, all-or-nothing run: a failed fetch, parse, or schema validation leaves every prior view unchanged.

## Push Refresh

A managed repository pushes to `main` → the Registry workflow runs `npm run indexer:refresh:repository -- <canonical>` → the Commons Registry Indexer validates the slug against `$REGISTRY/config/repositories.json` and rebuilds all views. Only a Registry commit publishes changes.

## Scheduled Backstop

`npm run indexer:refresh:scheduled` runs the same full `refresh` on a schedule; it covers drift, missed events, and upstream rewrites. Same action as push refresh, full scope.

## Shared

- All runs are idempotent: same inputs, same views. Manual, push, and scheduled triggers funnel into the single `refresh` path.
- The Commons Registry Indexer is the single writer of the five view payloads; `data/endpoints.json` and schemas are maintained through reviewed Registry changes.
- The Indexer writes files only: it never commits, pushes, lints, or publishes. Registry workflows own those steps, and credentials (for example `GITHUB_TOKEN`) stay in the workflow environment, never as CLI arguments or in generated views.
- Source-side consistency is checked by the read-only Commons Registry Peer; the Indexer projects committed source data.
