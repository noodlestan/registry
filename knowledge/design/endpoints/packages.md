# Design: Packages Endpoint

**Purpose:** Explain how `packages.json` identifies packages, locates them in their repository, and what consumers read from it.

**Publication:** Manual.

**Endpoint:** `data/packages.json`

**Schema:** [`schema/v1/packages.schema.json`](../../../schema/v1/packages.schema.json)

## Rationale

A Registry package view replaces the drifting hand-maintained inventory with a discoverable projection of package records and manifests.

## References

- Baseline: the hand-maintained inventory in `$OPS/knowledge/package-inventory.md`.
- Plan: `$MANAGEMENT/_backlog/3-now/plan-poc-manifest-registry/plan.md`.

## Definitions

- **Package** — a publishable unit declared by a package manifest (`package.json`) inside a project checkout.
- **Canonical name** — the npm name, e.g. `@art-lib/logger`; unscoped (no `@scope/`, e.g. `apps-art-md-web`) for private apps.
- **Project** — the repository checkout that owns the package.
- **Locator** — the owning repository slug, resolved against the repositories view; the package directory is not carried separately.

## Current State

The inventory is a hand-maintained document listing every project checkout and its packages, with local version, npm version, lifecycle status, and documentation files. It drifts: versions and status are snapshots.

## Published View

The published view is a manually authored snapshot built from Registry project resources and the temporary inventory inputs:

- **Membership and identity:** resources in `data/projects.json`.
- **Manifest values:** matching entries in the Registry inventory inputs.
- **Endpoint:** `$REGISTRY/data/packages.json` — see `$REGISTRY/knowledge/design/endpoints.md`.

```text
project resources + inventory inputs  ->  data/packages.json  ->  consumers
```

## View Shape

```text
Package
- name          resource name, e.g. "Package: Logger"
- canonical     "@art-lib/logger"
- owner         "Project: Art Lib"
- repository    "noodlestan/art-lib"
- license       "MIT"
- keywords      ["library", "records"]
- version       semver; omitted when the package was never published
- dependencies      ["commander@12.0.0"]
- peerDependencies  ["typescript@5.9.3"]
- devDependencies   ["prettier@3.9.10"]
```

## Rules

- Membership is repository-scoped: a package is listed when its project record declares it as a resource.
- Only public packages are published; private packages are filtered out.
- Unscoped names (no `@scope/`, e.g. `apps-art-md-web`) are private app packages per `$OPS/knowledge/design/npm-manifests.md`, and are therefore not listed.
- `version` is present only for published packages; absence means unpublished, not zero.
- `repository` is the owning slug only; the package directory is taken from the package manifest (`repository.directory`).
- Dependencies are reported in three separate lists, mirroring the manifest: `dependencies`, `peerDependencies`, `devDependencies`.
- The dependency lists carry the pins **declared in the package manifest**, not the pins resolved from the dependency sets.

## Consumers

- Commons Registry Indexer — publishes the endpoint.
- Commons Registry Peer — validates repository and package manifest dependencies against the packages endpoint, with these semantics exactly:
  - Only dependencies whose npm scope is a Registry namespace canonical (from `data/namespaces.json`) are gated; unscoped names and dependencies under external or non-Registry scopes produce no finding, ever.
  - The gate applies to `dependencies`, `peerDependencies`, and `devDependencies` in root and package manifests.
  - An in-scope dependency absent from this packages view (matched by canonical name) blocks as an error: the consumer must publish the package or remove the dependency.
  - An in-scope dependency present with a `version` newer than the declared base version alerts the consumer to upgrade, naming the declared and available versions; the alert is a warning only and never blocks.
  - An in-scope dependency present without a `version` produces no finding, and a declared range that cannot be parsed to a base version (`workspace:`, `latest`, `file:`, `npm:` aliases, dist-tags, `*` or x-ranges, empty) is skipped silently with no finding.
  - Peer never auto-fixes these findings: it reports them for the consumer to publish, remove, or upgrade.

## Deferred

Lifecycle status (`PUBLISHED`, `AHEAD`, `BEHIND`) is out of the view until use cases settle. Absence of `version` means unpublished. The remaining decisions belong to consumers, not the endpoint: whether to auto-update, alert, or block a commit depends on the consumer's version delta; recursive upgrades depend on other dependencies moving with it; the source for those decisions is probably each dependency's CHANGELOG.
