# Dependency-set audit

Read-only, generated from the inventory. Manifests: 80 · set checks: 91 · missing: 32 · version mismatch: 20 · type mismatch: 1 · unknown: 166 · one-off hits: 41

## art-boards

### cli/relayboard – cli/relayboard/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

## art-domains

### repo root – package.json

is

- Root Tools - lefthook 2.1.9 != 2.2.2; turbo 2.9.18 != 2.11.10
- Root TS - typescript is added; eslint is added; @noodlestan/eslint-config is added; @noodlestan/tsconfig is added; @types/node is added
- Root Lint - prettier 3.8.4 != 3.9.10; @noodlestan/prettier-config 0.1.0 != 0.1.1

## art-js

### cli/bin – cli/bin/package.json

is
(no sets adopted)

### cli/dev-server – cli/dev-server/package.json

is
(no sets adopted)

### cli/watcher – cli/watcher/package.json

is
(no sets adopted)

### libs/bundler – libs/bundler/package.json

is
(no sets adopted)

### libs/program – libs/program/package.json

is
(no sets adopted)

### libs/records – libs/records/package.json

is
(no sets adopted)

deps not covered by set

- @art-md/constructs@0.0.7
- @art-md/primitives@0.0.7
- @art-md/codec@0.0.5
- vitest@5.0.5

### libs/validator – libs/validator/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

### tests/records – tests/records/package.json

is
(no sets adopted)

deps not covered by set

- @art-js/records@*
- @art-lib/fs-records@0.0.3
- @art-md/codec@0.0.5
- @art-md/primitives@0.0.7
- vitest@5.0.5

## art-lib

### libs/config – libs/config/package.json

is
(no sets adopted)

deps not covered by set

- esbuild@0.28.2

### libs/fs-records – libs/fs-records/package.json

is
(no sets adopted)

deps not covered by set

- @art-md/primitives@0.0.6

### libs/logger – libs/logger/package.json

is
(no sets adopted)

### libs/operations – libs/operations/package.json

is

- Noodlestan CLI - @art-lib/config is added; @art-lib/operations is added

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

## art-md

### cli/bin – cli/bin/package.json

is

- Commander CLI - OK

deps not covered by set

- @art-md/codec@0.0.5
- @art-md/primitives@0.0.7
- vitest@5.0.5

### libs/codec – libs/codec/package.json

is
(no sets adopted)

deps not covered by set

- @art-md/primitives@0.0.7
- @art-md/constructs@0.0.7
- @art-md/parser@0.0.6
- @art-md/serializer@0.0.6
- vitest@5.0.5

### libs/constructs – libs/constructs/package.json

is
(no sets adopted)

deps not covered by set

- @art-md/primitives@0.0.7
- mdast-util-from-markdown@2.1.0
- mdast-util-phrasing@4.1.0
- @types/mdast@4.0.4
- @types/unist@3.0.3
- vitest@5.0.5

### libs/parser – libs/parser/package.json

is
(no sets adopted)

deps not covered by set

- @art-md/primitives@0.0.7
- @art-md/constructs@0.0.7
- mdast-util-from-markdown@2.1.0
- unist-util-visit@5.2.0
- @noodlestan/purrfiles-extract@0.0.1
- @purrception/lang-ts-extract@0.1.1
- @purrception/source-fs@0.1.1
- @types/mdast@4.0.4
- @types/unist@3.0.3
- vitest@5.0.5

### libs/primitives – libs/primitives/package.json

is
(no sets adopted)

deps not covered by set

- @types/mdast@4.0.4
- @types/unist@3.0.3
- mdast-util-from-markdown@2.1.0
- vitest@5.0.5

### libs/serializer – libs/serializer/package.json

is
(no sets adopted)

deps not covered by set

- @art-md/primitives@0.0.7
- @art-md/constructs@0.0.7
- mdast-util-to-markdown@2.1.0
- @types/mdast@4.0.4
- vitest@5.0.5

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

### spec – spec/package.json

is
(no sets adopted)

### tests/codec – tests/codec/package.json

is
(no sets adopted)

deps not covered by set

- @art-md/codec@0.0.5

## art-works

### cli/workspace – cli/workspace/package.json

is

- Commander CLI - OK
- Noodlestan CLI - @art-lib/config 0.0.1 != 0.0.2; @art-lib/operations is added

deps not covered by set

- @art-lib/fs-records@0.0.3
- @art-js/records@0.1.0
- @art-md/codec@0.0.3
- esbuild@0.28.2

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

## artificials

### apps/art-md-web – apps/art-md-web/package.json

is

- SolidJS App - vite-plugin-solid is added; vite-plugin-solid-svg is added
- Astro App - OK

deps not covered by set

- @art-md/codec@0.0.3
- @noodlestan/astro-components@0.1.2
- @noodlestan/purrfiles-entities@0.0.1
- @purrception/lang-ts@0.1.1
- @purrtrait/astro-components@0.0.1
- @purrtrait/code-renderer@0.0.11
- @purrtrait/jsdoc-renderer@0.0.2
- @purrtrait/lang-ts@0.0.12

### repo root – package.json

is

- Root Tools - OK
- Root TS - typescript is added; eslint is added; @noodlestan/eslint-config is added; @types/node is added
- Root Lint - OK

## artisans

### apps/art-mantras – apps/art-mantras/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK

## commons

### cli/indexer – cli/indexer/package.json

is
(no sets adopted)

### cli/peer – cli/peer/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools - turbo is added
- Root Lint - OK

## conventions

### repo root – package.json

is

- Root Tools - OK
- Root TS - eslint is added; @noodlestan/conventions-typescript is added; @noodlestan/conventions-unit-tests is added
- Root Lint - OK

deps not covered by set

- @types/nunjucks@3.2.6
- @vitest/coverage-v8@5.0.5
- vite@8.3.5
- vitest@5.0.5

### packages/commits – packages/commits/package.json

is
(no sets adopted)

### packages/jsx – packages/jsx/package.json

is
(no sets adopted)

deps not covered by set

- @noodlestan/conventions-typescript@*

### packages/scss – packages/scss/package.json

is
(no sets adopted)

### packages/solidjs – packages/solidjs/package.json

is
(no sets adopted)

deps not covered by set

- @noodlestan/conventions-jsx@*

### packages/typescript – packages/typescript/package.json

is
(no sets adopted)

### packages/unit-tests – packages/unit-tests/package.json

is
(no sets adopted)

deps not covered by set

- @noodlestan/conventions-typescript@*

## management

### _backlog/3-now/plan-migrate-planning-to-own-repos/plan__scaffold-package – _backlog/3-now/plan-migrate-planning-to-own-repos/plan__scaffold-package/package.json

is
(no sets adopted)

deps not covered by set

- @noodlestan/prettier-config@0.1.1
- lefthook@2.2.2
- prettier@3.9.10
- turbo@2.11.10

### repo root – package.json

is

- Root Tools - turbo is added
- Root Lint - OK

## no-comply

### apps/standard-ui-demo – apps/standard-ui-demo/package.json

is

- SolidJS App - OK
- Lucide Solid - lucide-solid dependencies vs peerDependencies

deps not covered by set

- @no-comply/meta@*
- @no-comply/solid-accessibility@*
- @no-comply/solid-composables@*
- @no-comply/solid-contexts@*
- @no-comply/solid-dev-tools@*
- @no-comply/solid-primitives@*
- @no-comply/standard-ui@*
- @purrception/lang-ts@0.1.0
- @purrpose/client-babel@0.0.11
- @purrpose/client-babel-preset-solidjs@0.0.12
- @purrpose/solid-shiki-service@0.0.13
- @purrtrait/client-tsx@0.0.11
- @purrtrait/code-renderer@0.0.11
- @purrtrait/jsdoc-renderer@0.0.1
- @purrtrait/lang-ts@0.0.11
- @purrtrait/solid-code@0.0.13
- @purrtrait/view-tsx@0.0.11
- prettier@3.9.10
- solid-services@4.3.2
- solidjs-use@2.3.0
- typescript@5.9.3
- jsdom@30.0.1

### cli/meta-extract – cli/meta-extract/package.json

is
(no sets adopted)

deps not covered by set

- @no-comply/meta@*
- @purrception/primitives@0.1.0
- @purrception/lang-ts-extract@0.1.0
- @purrception/source-fs@0.1.1

### libs/meta – libs/meta/package.json

is
(no sets adopted)

deps not covered by set

- @purrception/lang-ts@0.1.0
- @purrception/primitives@0.1.0

### libs/solid-accessibility – libs/solid-accessibility/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17

deps not covered by set

- @no-comply/solid-primitives@*
- @no-comply/meta-extract@0.0.11
- @purrception/source-fs@0.1.0

### libs/solid-composables – libs/solid-composables/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17
- Lucide Solid - lucide-solid ^1.6.1 != 1.61.0

deps not covered by set

- @no-comply/solid-accessibility@*
- @no-comply/solid-contexts@*
- @no-comply/solid-primitives@*
- @no-comply/meta-extract@0.0.11
- @purrception/source-fs@0.1.0

### libs/solid-contexts – libs/solid-contexts/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17
- Lucide Solid - lucide-solid ^1.61.0 != 1.61.0

deps not covered by set

- @no-comply/solid-accessibility@*
- @no-comply/solid-primitives@*
- solid-services@4.3.2
- @no-comply/meta-extract@0.0.11
- @purrception/source-fs@0.1.0
- html-parse-string@^0.0.9

### libs/solid-dev-tools – libs/solid-dev-tools/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17
- Lucide Solid - lucide-solid ^1.61.0 != 1.61.0

deps not covered by set

- @no-comply/solid-contexts@*
- @no-comply/solid-accessibility@*
- @no-comply/solid-primitives@*
- @no-comply/solid-composables@*
- @no-comply/standard-ui@*

### libs/solid-primitives – libs/solid-primitives/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17

deps not covered by set

- @no-comply/meta-extract@0.0.11
- @purrception/source-fs@0.1.0

### libs/standard-ui – libs/standard-ui/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17
- Lucide Solid - lucide-solid ^1.61.0 != 1.61.0

deps not covered by set

- @no-comply/solid-contexts@*
- @no-comply/solid-accessibility@*
- @no-comply/solid-primitives@*
- @no-comply/solid-composables@*
- @no-comply/meta-extract@0.0.11
- @purrception/source-fs@0.1.0

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

## noodlestan-web

### apps/noodlestan-web – apps/noodlestan-web/package.json

is

- Astro App - OK

deps not covered by set

- @noodlestan/astro-components@*

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - @vitest/coverage-v8 is added

deps not covered by set

- vite-plugin-solid@2.11.14
- vite-plugin-solid-svg@0.8.1

### packages/astro-components – packages/astro-components/package.json

is

- Astro Lib - astro ^7.4.2 != 7.4.2

## ops

### repo root – package.json

is

- Root Tools - turbo is added
- Root Lint - OK

## purrception

### cli/lang-ts-extract – cli/lang-ts-extract/package.json

is
(no sets adopted)

deps not covered by set

- @purrception/primitives@0.1.0
- @purrception/lang-ts@0.1.1
- typescript@5.9.3

### cli/source-fs – cli/source-fs/package.json

is
(no sets adopted)

deps not covered by set

- @purrception/primitives@0.1.0

### libs/lang-ts – libs/lang-ts/package.json

is
(no sets adopted)

deps not covered by set

- @purrception/primitives@0.1.0

### libs/primitives – libs/primitives/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

## purrfect

### repo root – package.json

is

- Root Tools - OK
- Root TS - typescript is added; eslint is added; @types/node is added
- Root Lint - OK

## purrfiles

### cli/purrfiles-extract – cli/purrfiles-extract/package.json

is
(no sets adopted)

deps not covered by set

- @noodlestan/purrfiles-entities@0.0.1
- @purrception/lang-ts-extract@0.1.1
- @purrception/primitives@0.1.0
- @purrception/source-fs@0.1.1
- vitest@5.0.5

### libs/purrfiles-entities – libs/purrfiles-entities/package.json

is
(no sets adopted)

deps not covered by set

- @purrception/lang-ts@0.1.1
- @purrception/primitives@0.1.0
- vitest@5.0.5

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - vitest is added

deps not covered by set

- @noodlestan/esbuild@0.1.1

## purrpose

### libs/client-babel-preset-solidjs – libs/client-babel-preset-solidjs/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17; vite-plugin-solid is added; vite-plugin-solid-svg is added

deps not covered by set

- @purrpose/client-babel@^0.0.11

### libs/client-babel – libs/client-babel/package.json

is
(no sets adopted)

deps not covered by set

- @types/babel__standalone@7.1.9

### libs/solid-shiki-service – libs/solid-shiki-service/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17

deps not covered by set

- @no-comply/solid-primitives@0.0.12
- prettier@^3.9.10

### repo root – package.json

is

- Root Tools - OK
- Root TS - @types/node is added
- Root Lint - OK
- Root Vite - OK

## purrtrait

### libs/astro-components – libs/astro-components/package.json

is

- Astro Lib - astro ^7 != 7.4.2; @noodlestan/prettier-config-astro is added; prettier-plugin-astro is added

deps not covered by set

- @purrtrait/code-renderer@0.0.11
- @purrtrait/jsdoc-renderer@0.0.2
- @purrtrait/lang-ts@0.0.12
- @purrception/lang-ts@0.1.1

### libs/client-tsx – libs/client-tsx/package.json

is
(no sets adopted)

deps not covered by set

- vite-plugin-solid@2.11.14
- typescript@^5.9.3

### libs/code-renderer – libs/code-renderer/package.json

is
(no sets adopted)

### libs/jsdoc-renderer – libs/jsdoc-renderer/package.json

is
(no sets adopted)

deps not covered by set

- @purrception/lang-ts@0.1.1

### libs/lang-ts – libs/lang-ts/package.json

is
(no sets adopted)

deps not covered by set

- @purrception/lang-ts@0.1.1
- @purrtrait/code-renderer@0.0.11

### libs/solid-code – libs/solid-code/package.json

is

- SolidJS Lib - solid-js ^1.9.17 != 1.9.17; vite-plugin-solid-svg is added

deps not covered by set

- @purrtrait/code-renderer@*
- @purrtrait/lang-ts@*

### libs/view-tsx – libs/view-tsx/package.json

is
(no sets adopted)

deps not covered by set

- @purrtrait/client-tsx@*
- vite-plugin-solid@2.11.14
- typescript@^5.9.3

### repo root – package.json

is

- Root Tools - OK
- Root TS - OK
- Root Lint - OK
- Root Vite - OK

deps not covered by set

- @noodlestan/esbuild@0.1.1

## registry

### repo root – package.json

is

- Root Tools - turbo is added
- Root Lint - OK
