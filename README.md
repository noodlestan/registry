# Noodlestan Registry

> Publish machine-consumable Noodlestan registry views as raw JSON endpoints.

JSON views of Noodlestan identity and dependency sets — namespaces, repositories, projects, packages, and dependency sets — with their JSON schemas, published as raw endpoints. Each view carries a `snapshot` date.

**Keywords:** registry, governance, json-api.

## Endpoints

| View            | Endpoint                                                                             | Schema                                  |
| --------------- | ------------------------------------------------------------------------------------ | --------------------------------------- |
| Endpoint index  | https://raw.githubusercontent.com/noodlestan/registry/main/data/endpoints.json       | —                                       |
| Namespaces      | https://raw.githubusercontent.com/noodlestan/registry/main/data/namespaces.json      | `schema/v1/namespaces.schema.json`      |
| Repositories    | https://raw.githubusercontent.com/noodlestan/registry/main/data/repositories.json    | `schema/v1/repositories.schema.json`    |
| Projects        | https://raw.githubusercontent.com/noodlestan/registry/main/data/projects.json        | `schema/v1/projects.schema.json`        |
| Packages        | https://raw.githubusercontent.com/noodlestan/registry/main/data/packages.json        | `schema/v1/packages.schema.json`        |
| Dependency Sets | https://raw.githubusercontent.com/noodlestan/registry/main/data/dependency-sets.json | `schema/v1/dependency-sets.schema.json` |

- Identity is the record's resource `name` (example: `Namespace: Art JS`); references between views are exact `name` matches.
- `canonical` carries the npm scope (namespaces), the GitHub slug (repositories), or the npm package name (project resources).
- Consumers compose file URLs as `https://raw.githubusercontent.com/{canonical}/main/{path}`.
- The payload's `schema` field identifies the view version; the endpoint URLs never move.
- Authoring sources and acceptance rules: the registry views specs attached to Plan: POC Manifest Registry.

## Refreshing the views

The [Commons Indexer](https://github.com/noodlestan/commons/tree/main/cli/indexer) is installed in this repository as a devDependency (`@noodle-commons/indexer`) and operated only through the `package.json` entries — never run the binary directly or from another directory:

- `npm run indexer:refresh` — manual full rebuild of all five views.
- `npm run indexer:refresh:repository -- <canonical>` — repository push trigger; the slug is validated and the full rebuild still runs.
- `npm run indexer:refresh:scheduled` — scheduled backstop, the same full refresh.

### Live refresh authentication

Mint a short-lived GitHub App installation token per run with this repository's script and capture it into `GITHUB_TOKEN` (never persist or log the token, never pass it as a CLI argument):

```bash
GITHUB_TOKEN=$(node scripts/mint-installation-token.mjs ~/.config/noodlestan/indexer.pem <client-id> <installation-id>) npm run indexer:refresh
```

App setup, key storage, minting behaviour, and known limits are documented in the [Indexer installation design](https://github.com/noodlestan/commons/blob/main/cli/indexer/knowledge/design/installation.md) in Commons.

## Development

### Scripts

- **$** `npm run lint` — Lint markdown files.
- **$** `npm run lint:fix` — Fix formatting and lint issues.
- **$** `npm run ci` — Run all CI scripts in all packages.
- **$** `npm run peer:check` — Enforce Noodlestan Commons conventions.

## License

MIT License

Copyright (c) 2026 Noodlestan https://noodlestan.org/

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
