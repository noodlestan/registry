# Design: Tools

**Purpose:** Identify the tools that produce and consume Registry data and explain their responsibilities.

**Commons repository:** `noodlestan/noodle-commons` hosts both tools.

## Commons Registry Indexer — `@noodle-commons/indexer`

**Binary:** `commons-indexer-cli`.

See [design/workflows.md](workflows.md).

**Responsibilities:**

- The source of truth for managed-repository membership is `$REGISTRY/config/repositories.json`, a reviewed allowlist checked in as `{ "repositories": ["git@github.com:noodlestan/{repo}.git"] }`. Canonical slugs are derived from those SSH remotes (strip `git@github.com:` and the trailing `.git`).
- Adding or removing a repository is a reviewed Registry `repositories.json` configuration change.
- The single writer of the five view payloads: namespaces, repositories, projects, packages, and dependency sets. The endpoint index and versioned schemas remain reviewed Registry inputs.
- Rebuilds all views on manual refresh, a managed-repository push, and scheduled backstop; refresh is deterministic and all-or-nothing.
- Runs with the Registry checkout: the process working directory resolves the allowlist, schemas, dependency-set records, and `data/` outputs.
- Invoked through the Registry npm scripts `indexer:refresh`, `indexer:refresh:repository -- <canonical>`, and `indexer:refresh:scheduled`.
- Reads managed-repository records and manifests from GitHub remotes only, never from local checkouts.

**Triggers:**

- manual run
- push from a managed repository
- scheduled backstop.

**Hosted in:** `$COMMONS/cli/indexer`.

**Installed in:** `registry` (it runs with the registry checkout).

## Commons Registry Peer — `@noodle-commons/peer`

**Binary:** `commons-peer-cli`.

**Responsibilities:**

- Validates monorepo root and package manifests against policy and records.
- The v1 `check` command is read-only; it does not edit manifests, records, or generated files.
- Validates monorepo root vs root records, and package manifest vs package records.
- Validates declared cross-repository dependencies and `artDependencies`; it does not infer or generate relationships.
- Validates repository and package manifests against the dependency sets named by their records, following the Ops pinning rules. Dependency-set names belong in records, not manifests.
- Reads the Packages, Repositories, and Dependency Sets Registry views as needed for validation.

**Triggers:** manual check or adopted pre-commit check in a source repository.

**Hosted in:** `$COMMONS/cli/peer`.

**Installed in:** All managed monorepos.

## `@art-works/workspace-cli`

**Responsibilities:**

- Consumer only — executes workspace operations over checkouts: `clone`, `sanity`, `branch`, `link`, `publish` — Currently reads records, might consume registry endpoints in the future.

## `noodlestan-web` Website Collection Builder

**Responsibilities:**

- Consumer only — builds the website's project collection from project records. Currenly reads records, will switch to registry soon.

**Triggers:** manual (`npm run update-project-records`, `update-project-collection`).
