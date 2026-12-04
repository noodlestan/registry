# Dependency-set audit

Inventory-derived, read-only audit; source manifests are never opened. All missing members and candidate differences are proposals for review, not authorization to edit manifests. Scope: 20 roots + 60 packages = 80 manifests; 80 mapped, 0 missing mapping rows. Existing-set mapping checks: 89 · exact: 229 · missing: 29 · version mismatch: 20 · type mismatch: 0 · conflicting set pins/kinds: 0 · candidate checks: 23 (exact 16, would add 1, version 5, kind 1) · one-off matches: 72 · one-off version mismatches: 0 · unused exclusions: 1 · uncovered dependencies: 114.

## Mapping and configuration issues

- No adopters assigned to set: CLI Development
- No adopters assigned to set: Purrception Extraction
- No adopters assigned to set: Purrtrait Presentation

## art-boards

### cli/relayboard – cli/relayboard/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

## art-domains

### repo root – package.json

is

- Root Tools — lefthook version 2.1.9 → 2.2.2 (devDependencies); turbo version 2.9.18 → 2.11.10 (devDependencies)
- Root TS — typescript is added (devDependencies 5.9.3); eslint is added (devDependencies 8.57.1); @noodlestan/eslint-config is added (devDependencies 0.0.9); @noodlestan/tsconfig is added (devDependencies 0.2.1); @types/node is added (devDependencies 24.13.0)
- Root Lint — prettier version 3.8.4 → 3.9.10 (devDependencies); @noodlestan/prettier-config version 0.1.0 → 0.1.1 (devDependencies)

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

candidate sets

- Candidate Vitest — exact match
  deps not covered by set
- @art-md/constructs@0.0.7 (dependencies)
- @art-md/primitives@0.0.7 (dependencies)
- @art-md/codec@0.0.5 (devDependencies)

### libs/validator – libs/validator/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

### tests/records – tests/records/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match
  deps not covered by set
- @art-js/records@* (dependencies)
- @art-lib/fs-records@0.0.3 (dependencies)
- @art-md/codec@0.0.5 (dependencies)
- @art-md/primitives@0.0.7 (dependencies)

## art-lib

### libs/config – libs/config/package.json

is
(no sets adopted)
deps not covered by set

- esbuild@0.28.2 (dependencies)

### libs/fs-records – libs/fs-records/package.json

is
(no sets adopted)
deps not covered by set

- @art-md/primitives@0.0.6 (dependencies)

### libs/logger – libs/logger/package.json

is
(no sets adopted)

### libs/operations – libs/operations/package.json

is
(no sets adopted)
deps not covered by set

- @art-lib/logger@0.0.1 (dependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

## art-md

### cli/bin – cli/bin/package.json

is

- Commander CLI — OK

candidate sets

- Candidate Vitest — exact match
  deps not covered by set
- @art-md/codec@0.0.5 (dependencies)
- @art-md/primitives@0.0.7 (dependencies)

### libs/codec – libs/codec/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match
  deps not covered by set
- @art-md/primitives@0.0.7 (dependencies)
- @art-md/constructs@0.0.7 (dependencies)
- @art-md/parser@0.0.6 (dependencies)
- @art-md/serializer@0.0.6 (dependencies)

### libs/constructs – libs/constructs/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match
  deps not covered by set
- @art-md/primitives@0.0.7 (dependencies)
- mdast-util-from-markdown@2.1.0 (dependencies)
- mdast-util-phrasing@4.1.0 (dependencies)
- @types/mdast@4.0.4 (devDependencies)
- @types/unist@3.0.3 (devDependencies)

### libs/parser – libs/parser/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match

one-offs covered

- @purrception/lang-ts-extract excluded as unused by decision
- @purrception/source-fs@0.1.1 (devDependencies)
- tsx@4.23.15 (devDependencies)
  deps not covered by set
- @art-md/primitives@0.0.7 (dependencies)
- @art-md/constructs@0.0.7 (dependencies)
- mdast-util-from-markdown@2.1.0 (dependencies)
- unist-util-visit@5.2.0 (dependencies)
- @noodlestan/purrfiles-extract@0.0.1 (devDependencies)
- @types/mdast@4.0.4 (devDependencies)
- @types/unist@3.0.3 (devDependencies)

### libs/primitives – libs/primitives/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match
  deps not covered by set
- @types/mdast@4.0.4 (devDependencies)
- @types/unist@3.0.3 (devDependencies)
- mdast-util-from-markdown@2.1.0 (devDependencies)

### libs/serializer – libs/serializer/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match
  deps not covered by set
- @art-md/primitives@0.0.7 (dependencies)
- @art-md/constructs@0.0.7 (dependencies)
- mdast-util-to-markdown@2.1.0 (dependencies)
- @types/mdast@4.0.4 (devDependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

### spec – spec/package.json

is
(no sets adopted)

### tests/codec – tests/codec/package.json

is
(no sets adopted)

one-offs covered

- tsx@4.23.15 (devDependencies)
  deps not covered by set
- @art-md/codec@0.0.5 (dependencies)

## art-works

### cli/workspace – cli/workspace/package.json

is

- Commander CLI — OK
- Noodlestan CLI — @art-lib/config version 0.0.1 → 0.0.2 (dependencies)

one-offs covered

- simple-git@4.0.2 (dependencies)
  deps not covered by set
- @art-lib/fs-records@0.0.3 (dependencies)
- @art-js/records@0.1.0 (dependencies)
- @art-md/codec@0.0.3 (dependencies)
- esbuild@0.28.2 (dependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

## artificials

### apps/art-md-web – apps/art-md-web/package.json

is

- SolidJS App — vite-plugin-solid is added (devDependencies 2.11.14); vite-plugin-solid-svg is added (devDependencies 0.8.1)
- Astro App — OK

candidate sets

- Candidate Purrtrait Presentation Core — exact match

one-offs covered

- @astrojs/mdx@8.1.1 (dependencies)
- @astrojs/solid-js@7.1.1 (dependencies)
- @purrception/lang-ts@0.1.1 (dependencies)
- @purrtrait/astro-components@0.0.1 (dependencies)
- marked@18.1.2 (dependencies)
- shiki@4.5.0 (dependencies)
  deps not covered by set
- @art-md/codec@0.0.3 (dependencies)
- @noodlestan/astro-components@0.1.2 (dependencies)
- @noodlestan/purrfiles-entities@0.0.1 (dependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — typescript is added (devDependencies 5.9.3); eslint is added (devDependencies 8.57.1); @noodlestan/eslint-config is added (devDependencies 0.0.9); @types/node is added (devDependencies 24.13.0)
- Root Lint — OK

## artisans

### apps/art-mantras – apps/art-mantras/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK

## commons

### cli/indexer – cli/indexer/package.json

is
(no sets adopted)

### cli/peer – cli/peer/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools — turbo is added (devDependencies 2.11.10)
- Root Lint — OK

## conventions

### repo root – package.json

is

- Root Tools — OK
- Root TS — eslint is added (devDependencies 8.57.1); @noodlestan/conventions-typescript is added (devDependencies 0.1.0); @noodlestan/conventions-unit-tests is added (devDependencies 0.1.0)
- Root Lint — OK

one-offs covered

- nunjucks@3.2.4 (devDependencies)
- tsx@4.23.15 (devDependencies)
  deps not covered by set
- @types/nunjucks@3.2.6 (devDependencies)
- @vitest/coverage-v8@5.0.5 (devDependencies)
- vite@8.3.5 (devDependencies)
- vitest@5.0.5 (devDependencies)

### packages/commits – packages/commits/package.json

is
(no sets adopted)

### packages/jsx – packages/jsx/package.json

is
(no sets adopted)
deps not covered by set

- @noodlestan/conventions-typescript@* (dependencies)

### packages/scss – packages/scss/package.json

is
(no sets adopted)

### packages/solidjs – packages/solidjs/package.json

is
(no sets adopted)
deps not covered by set

- @noodlestan/conventions-jsx@* (dependencies)

### packages/typescript – packages/typescript/package.json

is
(no sets adopted)

### packages/unit-tests – packages/unit-tests/package.json

is
(no sets adopted)
deps not covered by set

- @noodlestan/conventions-typescript@* (dependencies)

## management

### _backlog/3-now/plan-migrate-planning-to-own-repos/plan__scaffold-package – _backlog/3-now/plan-migrate-planning-to-own-repos/plan__scaffold-package/package.json

is
(no sets adopted)
deps not covered by set

- @noodlestan/prettier-config@0.1.1 (devDependencies)
- lefthook@2.2.2 (devDependencies)
- prettier@3.9.10 (devDependencies)
- turbo@2.11.10 (devDependencies)

### repo root – package.json

is

- Root Tools — turbo is added (devDependencies 2.11.10)
- Root Lint — OK

## no-comply

### apps/standard-ui-demo – apps/standard-ui-demo/package.json

is

- SolidJS App — OK

candidate sets

- Candidate Purrception AST Model — @purrception/lang-ts version 0.1.0 → 0.1.1 (dependencies); @purrception/primitives would be added (dependencies 0.1.0)
- Candidate Purrtrait Presentation Core — @purrtrait/jsdoc-renderer version 0.0.1 → 0.0.2 (dependencies); @purrtrait/lang-ts version 0.0.11 → 0.0.12 (dependencies)

one-offs covered

- @purrtrait/client-tsx@0.0.11 (dependencies)
- @purrtrait/solid-code@0.0.13 (dependencies)
- @purrtrait/view-tsx@0.0.11 (dependencies)
- @solid-primitives/intersection-observer@2.2.4 (dependencies)
- @solid-primitives/mutation-observer@1.2.3 (dependencies)
- @solid-primitives/resize-observer@2.1.5 (dependencies)
- @solid-primitives/storage@4.3.4 (dependencies)
- @solidjs/router@0.16.1 (dependencies)
- babel-plugin-jsx-dom-expressions@0.40.7 (dependencies)
- dotenv@17.4.2 (dependencies)
- lucide-solid@1.61.0 (dependencies)
- shiki@4.3.0 (dependencies)
- csstype@3.2.3 (devDependencies)
  deps not covered by set
- @no-comply/meta@* (dependencies)
- @no-comply/solid-accessibility@* (dependencies)
- @no-comply/solid-composables@* (dependencies)
- @no-comply/solid-contexts@* (dependencies)
- @no-comply/solid-dev-tools@* (dependencies)
- @no-comply/solid-primitives@* (dependencies)
- @no-comply/standard-ui@* (dependencies)
- @purrpose/client-babel@0.0.11 (dependencies)
- @purrpose/client-babel-preset-solidjs@0.0.12 (dependencies)
- @purrpose/solid-shiki-service@0.0.13 (dependencies)
- prettier@3.9.10 (dependencies)
- solid-services@4.3.2 (dependencies)
- solidjs-use@2.3.0 (dependencies)
- typescript@5.9.3 (dependencies)
- jsdom@30.0.1 (devDependencies)

### cli/meta-extract – cli/meta-extract/package.json

is
(no sets adopted)

candidate sets

- Candidate Purrception Extraction CLI — @purrception/lang-ts-extract version 0.1.0 → 0.1.1 (dependencies); @purrception/source-fs kind dependencies → devDependencies (0.1.1)
  deps not covered by set
- @no-comply/meta@* (dependencies)

### libs/meta – libs/meta/package.json

is
(no sets adopted)

candidate sets

- Candidate Purrception AST Model — @purrception/lang-ts version 0.1.0 → 0.1.1 (dependencies)

### libs/solid-accessibility – libs/solid-accessibility/package.json

is

- SolidJS Lib — solid-js version ^1.9.17 → 1.9.17 (peerDependencies)

one-offs covered

- @purrception/source-fs@0.1.0 (devDependencies)
- tsx@4.23.15 (devDependencies)
  deps not covered by set
- @no-comply/solid-primitives@* (dependencies)
- @no-comply/meta-extract@0.0.11 (devDependencies)

### libs/solid-composables – libs/solid-composables/package.json

is

- SolidJS Lib — solid-js version ^1.9.17 → 1.9.17 (peerDependencies)
- Lucide Solid — lucide-solid version ^1.6.1 → 1.61.0 (peerDependencies)

one-offs covered

- @solid-primitives/resize-observer@2.1.5 (dependencies)
- @solid-primitives/set@0.7.3 (dependencies)
- @purrception/source-fs@0.1.0 (devDependencies)
- sass-embedded@1.104.0 (devDependencies)
- tsx@4.23.15 (devDependencies)
  deps not covered by set
- @no-comply/solid-accessibility@* (dependencies)
- @no-comply/solid-contexts@* (dependencies)
- @no-comply/solid-primitives@* (dependencies)
- @no-comply/meta-extract@0.0.11 (devDependencies)

### libs/solid-contexts – libs/solid-contexts/package.json

is

- SolidJS Lib — solid-js version ^1.9.17 → 1.9.17 (peerDependencies)
- Lucide Solid — lucide-solid version ^1.61.0 → 1.61.0 (peerDependencies)

one-offs covered

- @solid-primitives/map@0.7.3 (dependencies)
- @solid-primitives/refs@1.1.3 (dependencies)
- @solid-primitives/set@0.7.3 (dependencies)
- ts-deepmerge@8.0.0 (dependencies)
- @purrception/source-fs@0.1.0 (devDependencies)
- tsx@4.23.15 (devDependencies)
- i18next@^24.2.3 (peerDependencies)
  deps not covered by set
- @no-comply/solid-accessibility@* (dependencies)
- @no-comply/solid-primitives@* (dependencies)
- solid-services@4.3.2 (dependencies)
- @no-comply/meta-extract@0.0.11 (devDependencies)
- html-parse-string@^0.0.9 (peerDependencies)

### libs/solid-dev-tools – libs/solid-dev-tools/package.json

is

- SolidJS Lib — solid-js version ^1.9.17 → 1.9.17 (peerDependencies)
- Lucide Solid — lucide-solid version ^1.61.0 → 1.61.0 (peerDependencies)
  deps not covered by set
- @no-comply/solid-contexts@* (dependencies)
- @no-comply/solid-accessibility@* (dependencies)
- @no-comply/solid-primitives@* (dependencies)
- @no-comply/solid-composables@* (dependencies)
- @no-comply/standard-ui@* (dependencies)

### libs/solid-primitives – libs/solid-primitives/package.json

is

- SolidJS Lib — solid-js version ^1.9.17 → 1.9.17 (peerDependencies)

one-offs covered

- @purrception/source-fs@0.1.0 (devDependencies)
- tsx@4.23.15 (devDependencies)
  deps not covered by set
- @no-comply/meta-extract@0.0.11 (devDependencies)

### libs/standard-ui – libs/standard-ui/package.json

is

- SolidJS Lib — solid-js version ^1.9.17 → 1.9.17 (peerDependencies)
- Lucide Solid — lucide-solid version ^1.61.0 → 1.61.0 (peerDependencies)

one-offs covered

- @purrception/source-fs@0.1.0 (devDependencies)
- sass@1.101.0 (devDependencies)
- tsx@4.23.15 (devDependencies)
  deps not covered by set
- @no-comply/solid-contexts@* (dependencies)
- @no-comply/solid-accessibility@* (dependencies)
- @no-comply/solid-primitives@* (dependencies)
- @no-comply/solid-composables@* (dependencies)
- @no-comply/meta-extract@0.0.11 (devDependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

## noodlestan-web

### apps/noodlestan-web – apps/noodlestan-web/package.json

is

- Astro App — OK
  deps not covered by set
- @noodlestan/astro-components@* (dependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — @vitest/coverage-v8 is added (devDependencies 5.0.5)

one-offs covered

- tsx@4.23.15 (devDependencies)
  deps not covered by set
- vite-plugin-solid@2.11.14 (devDependencies)
- vite-plugin-solid-svg@0.8.1 (devDependencies)

### packages/astro-components – packages/astro-components/package.json

is

- Astro Lib — astro version ^7.4.2 → 7.4.2 (peerDependencies)

## ops

### repo root – package.json

is

- Root Tools — turbo is added (devDependencies 2.11.10)
- Root Lint — OK

## purrception

### cli/lang-ts-extract – cli/lang-ts-extract/package.json

is
(no sets adopted)

one-offs covered

- @purrception/primitives@0.1.0 (dependencies)
- @purrception/lang-ts@0.1.1 (dependencies)
  deps not covered by set
- typescript@5.9.3 (dependencies)

### cli/source-fs – cli/source-fs/package.json

is
(no sets adopted)

one-offs covered

- @purrception/primitives@0.1.0 (dependencies)
- chokidar@5.0.0 (dependencies)
- perfect-debounce@2.1.0 (dependencies)

### libs/lang-ts – libs/lang-ts/package.json

is
(no sets adopted)

one-offs covered

- @purrception/primitives@0.1.0 (dependencies)

### libs/primitives – libs/primitives/package.json

is
(no sets adopted)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

## purrfect

### repo root – package.json

is

- Root Tools — OK
- Root TS — typescript is added (devDependencies 5.9.3); eslint is added (devDependencies 8.57.1); @types/node is added (devDependencies 24.13.0)
- Root Lint — OK

## purrfiles

### cli/purrfiles-extract – cli/purrfiles-extract/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match

one-offs covered

- @purrception/lang-ts-extract@0.1.1 (dependencies)
- @purrception/primitives@0.1.0 (dependencies)
- @purrception/source-fs@0.1.1 (dependencies)
  deps not covered by set
- @noodlestan/purrfiles-entities@0.0.1 (dependencies)

### libs/purrfiles-entities – libs/purrfiles-entities/package.json

is
(no sets adopted)

candidate sets

- Candidate Vitest — exact match

one-offs covered

- @purrception/lang-ts@0.1.1 (dependencies)
- @purrception/primitives@0.1.0 (dependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — vitest is added (devDependencies 5.0.5)
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

## purrpose

### libs/client-babel-preset-solidjs – libs/client-babel-preset-solidjs/package.json

is

- SolidJS Lib — vite-plugin-solid is added (devDependencies 2.11.14); vite-plugin-solid-svg is added (devDependencies 0.8.1); solid-js version ^1.9.17 → 1.9.17 (peerDependencies)

one-offs covered

- babel-plugin-jsx-dom-expressions@^0.40.7 (peerDependencies)
  deps not covered by set
- @purrpose/client-babel@^0.0.11 (peerDependencies)

### libs/client-babel – libs/client-babel/package.json

is
(no sets adopted)

one-offs covered

- @babel/standalone@^7.29.7 (peerDependencies)
- assert@^2.1.0 (peerDependencies)
  deps not covered by set
- @types/babel__standalone@7.1.9 (devDependencies)

### libs/solid-shiki-service – libs/solid-shiki-service/package.json

is

- SolidJS Lib — solid-js version ^1.9.17 → 1.9.17 (peerDependencies)

one-offs covered

- shiki@^4.3.0 (peerDependencies)
  deps not covered by set
- @no-comply/solid-primitives@0.0.12 (dependencies)
- prettier@^3.9.10 (peerDependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — @types/node is added (devDependencies 24.13.0)
- Root Lint — OK
- Root Vite — OK

## purrtrait

### libs/astro-components – libs/astro-components/package.json

is

- Astro Lib — @noodlestan/prettier-config-astro is added (devDependencies 0.1.1); prettier-plugin-astro is added (devDependencies 1.1.0); astro version ^7 → 7.4.2 (peerDependencies)

one-offs covered

- @purrtrait/code-renderer@0.0.11 (dependencies)
- @purrtrait/jsdoc-renderer@0.0.2 (dependencies)
- @purrtrait/lang-ts@0.0.12 (dependencies)
- marked@18.1.2 (dependencies)
- @purrception/lang-ts@0.1.1 (devDependencies)
- shiki@^4 (peerDependencies)

### libs/client-tsx – libs/client-tsx/package.json

is
(no sets adopted)
deps not covered by set

- vite-plugin-solid@2.11.14 (devDependencies)
- typescript@^5.9.3 (peerDependencies)

### libs/code-renderer – libs/code-renderer/package.json

is
(no sets adopted)

### libs/jsdoc-renderer – libs/jsdoc-renderer/package.json

is
(no sets adopted)

one-offs covered

- @purrception/lang-ts@0.1.1 (devDependencies)

### libs/lang-ts – libs/lang-ts/package.json

is
(no sets adopted)

one-offs covered

- @purrception/lang-ts@0.1.1 (dependencies)
- @purrtrait/code-renderer@0.0.11 (dependencies)

### libs/solid-code – libs/solid-code/package.json

is

- SolidJS Lib — vite-plugin-solid-svg is added (devDependencies 0.8.1); solid-js version ^1.9.17 → 1.9.17 (peerDependencies)

one-offs covered

- @purrtrait/code-renderer@* (dependencies)
- @purrtrait/lang-ts@* (dependencies)

### libs/view-tsx – libs/view-tsx/package.json

is
(no sets adopted)

one-offs covered

- @purrtrait/client-tsx@* (dependencies)
  deps not covered by set
- vite-plugin-solid@2.11.14 (devDependencies)
- typescript@^5.9.3 (peerDependencies)

### repo root – package.json

is

- Root Tools — OK
- Root TS — OK
- Root Lint — OK
- Root Vite — OK
  deps not covered by set
- @noodlestan/esbuild@0.1.1 (devDependencies)

## registry

### repo root – package.json

is

- Root Tools — turbo is added (devDependencies 2.11.10)
- Root Lint — OK
