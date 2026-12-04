#!/usr/bin/env node
// Throwaway audit: checks the curated decision file against the inventory.
// Read-only. Never opens a manifest. Writes only temp/audit-dependency-sets.md.
import { readFileSync, readdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const WORKSPACE = process.env.WORKSPACE || process.cwd();
const REGISTRY = join(WORKSPACE, 'checkouts/registry');
const DATA = join(REGISTRY, 'temp/data');
const OUT = join(REGISTRY, 'temp/audit-dependency-sets.md');

// name -> { target, deps:{name:ver}, peers:{}, devs:{} }  (pins from §1 / §1.1)
const SETS = {
	'Root Tools': { target: 'repo', devs: { lefthook: '2.2.2', turbo: '2.11.10' } },
	'Root TS': {
		target: 'repo',
		devs: {
			typescript: '5.9.3',
			eslint: '8.57.1',
			'@noodlestan/eslint-config': '0.0.9',
			'@noodlestan/tsconfig': '0.2.1',
			'@noodlestan/conventions-typescript': '0.1.0',
			'@noodlestan/conventions-unit-tests': '0.1.0',
			'@types/node': '24.13.0',
		},
	},
	'Root Lint': {
		target: 'repo',
		devs: { prettier: '3.9.10', '@noodlestan/prettier-config': '0.1.1' },
	},
	'Root Vite': {
		target: 'repo',
		devs: { vite: '8.3.5', vitest: '5.0.5', '@vitest/coverage-v8': '5.0.5' },
	},
	'SolidJS Lib': {
		target: 'package',
		peers: { 'solid-js': '1.9.17' },
		devs: { 'vite-plugin-solid': '2.11.14', 'vite-plugin-solid-svg': '0.8.1' },
	},
	'SolidJS App': {
		target: 'package',
		deps: { 'solid-js': '1.9.17' },
		devs: { 'vite-plugin-solid': '2.11.14', 'vite-plugin-solid-svg': '0.8.1' },
	},
	'Astro Lib': {
		target: 'package',
		peers: { astro: '7.4.2' },
		devs: { '@noodlestan/prettier-config-astro': '0.1.1', 'prettier-plugin-astro': '1.1.0' },
	},
	'Astro App': {
		target: 'package',
		deps: { astro: '7.4.2' },
		devs: { '@noodlestan/prettier-config-astro': '0.1.1', 'prettier-plugin-astro': '1.1.0' },
	},
	'CLI Development': { target: 'package', devs: { '@noodlestan/esbuild': '0.1.1' } },
	'Lucide Solid': { target: 'package', peers: { 'lucide-solid': '1.61.0' } },
	'Commander CLI': { target: 'package', deps: { commander: '12.0.0' } },
	'Noodlestan CLI': {
		target: 'package',
		deps: {
			'@art-lib/config': '0.0.2',
			'@art-lib/logger': '0.0.1',
			'@art-lib/operations': '0.0.1',
		},
	},
};

// one-offs (§2) — reported, never gaps
const ONEOFFS = new Set([
	'tsx',
	'nunjucks',
	'simple-git',
	'chokidar',
	'perfect-debounce',
	'marked',
	'shiki',
	'sass',
	'sass-embedded',
	'dotenv',
	'i18next',
	'babel-plugin-jsx-dom-expressions',
	'@solidjs/router',
	'@babel/standalone',
	'assert',
	'csstype',
	'ts-deepmerge',
	'@solid-primitives/intersection-observer',
	'@solid-primitives/map',
	'@solid-primitives/mutation-observer',
	'@solid-primitives/refs',
	'@solid-primitives/resize-observer',
	'@solid-primitives/set',
	'@solid-primitives/storage',
	'@astrojs/mdx',
	'@astrojs/solid-js',
]);

const ROOT4 = ['Root Tools', 'Root TS', 'Root Lint', 'Root Vite'];
const ROOT3 = ['Root Tools', 'Root TS', 'Root Lint'];
const ROOT2 = ['Root Tools', 'Root Lint'];
const SOLID_LIB = ['SolidJS Lib'];
const SOLID_LIB_LUCIDE = ['SolidJS Lib', 'Lucide Solid'];

// mapping (§3): repo -> sets for root; "repo/path" -> sets for packages
const ROOT_MAP = {
	'art-boards': ROOT4,
	'art-domains': ROOT3,
	'art-js': ROOT4,
	'art-lib': ROOT4,
	'art-md': ROOT4,
	'art-works': ROOT4,
	artificials: ROOT3,
	artisans: ROOT3,
	commons: ROOT2,
	conventions: ROOT3,
	management: ROOT2,
	'no-comply': ROOT4,
	'noodlestan-web': ROOT4,
	ops: ROOT2,
	purrception: ROOT4,
	purrfect: ROOT3,
	purrfiles: ROOT4,
	purrpose: ROOT4,
	purrtrait: ROOT4,
	registry: ROOT2,
};
const PKG_MAP = {
	'art-lib/libs/operations': ['Noodlestan CLI'],
	'art-md/cli/bin': ['Commander CLI'],
	'art-works/cli/workspace': ['Commander CLI', 'Noodlestan CLI'],
	'artificials/apps/art-md-web': ['SolidJS App', 'Astro App'],
	'no-comply/apps/standard-ui-demo': ['SolidJS App', 'Lucide Solid'],
	'no-comply/libs/solid-accessibility': SOLID_LIB,
	'no-comply/libs/solid-composables': SOLID_LIB_LUCIDE,
	'no-comply/libs/solid-contexts': SOLID_LIB_LUCIDE,
	'no-comply/libs/solid-dev-tools': SOLID_LIB_LUCIDE,
	'no-comply/libs/solid-primitives': SOLID_LIB,
	'no-comply/libs/standard-ui': SOLID_LIB_LUCIDE,
	'noodlestan-web/apps/noodlestan-web': ['Astro App'],
	'noodlestan-web/packages/astro-components': ['Astro Lib'],
	'purrpose/libs/client-babel-preset-solidjs': SOLID_LIB,
	'purrpose/libs/solid-shiki-service': SOLID_LIB,
	'purrtrait/libs/astro-components': ['Astro Lib'],
	'purrtrait/libs/solid-code': SOLID_LIB,
};

const KINDS = ['dependencies', 'devDependencies', 'peerDependencies'];
const short = m =>
	m.path === 'package.json' ? 'repo root' : m.path.replace(/\/package\.json$/, '');

const stats = {
	missing: 0,
	version: 0,
	type: 0,
	unknown: 0,
	oneoff: 0,
	manifests: 0,
	setsChecked: 0,
};
const lines = [];

for (const owner of readdirSync(DATA)) {
	const op = join(DATA, owner);
	if (!statSync(op).isDirectory()) continue;
	for (const repo of readdirSync(op)) {
		const file = join(op, repo, 'inputs.json');
		if (!existsSync(file)) continue;
		const inv = JSON.parse(readFileSync(file, 'utf8'));
		if (repo === 'workspace-tooling') continue;
		const blocks = [];
		for (const m of inv.manifests) {
			stats.manifests++;
			const isRoot = m.path === 'package.json';
			const key = isRoot ? null : `${repo}/${m.path.replace(/\/package\.json$/, '')}`;
			const adopted = isRoot ? ROOT_MAP[repo] || [] : PKG_MAP[key] || [];
			const actual = {};
			for (const k of KINDS)
				for (const [n, v] of Object.entries(m[k] || {})) actual[n] = { v, kind: k };
			const expected = {};
			for (const s of adopted) {
				stats.setsChecked++;
				const def = SETS[s];
				for (const [k, label] of [
					['deps', 'dependencies'],
					['peers', 'peerDependencies'],
					['devs', 'devDependencies'],
				])
					for (const [n, v] of Object.entries(def[k] || {}))
						expected[n] = { v, kind: label, set: s };
			}
			const setLines = [];
			for (const s of adopted) {
				const def = SETS[s];
				const parts = [];
				for (const [k, label] of [
					['deps', 'dependencies'],
					['peers', 'peerDependencies'],
					['devs', 'devDependencies'],
				])
					for (const [n, v] of Object.entries(def[k] || {})) {
						const a = actual[n];
						if (!a) {
							parts.push(`${n} is added`);
							stats.missing++;
						} else if (a.kind !== label) {
							parts.push(`${n} ${a.kind} vs ${label}`);
							stats.type++;
						} else if (a.v !== v) {
							parts.push(`${n} ${a.v} != ${v}`);
							stats.version++;
						}
					}
				setLines.push(`- ${s} - ${parts.length ? parts.join('; ') : 'OK'}`);
			}
			const unknown = [];
			for (const [n, a] of Object.entries(actual)) {
				if (expected[n]) continue;
				if (ONEOFFS.has(n)) {
					stats.oneoff++;
					continue;
				}
				unknown.push(`${n}@${a.v}`);
				stats.unknown++;
			}
			blocks.push(
				`### ${short(m)} – ${m.path}\nis\n${setLines.length ? setLines.join('\n') : '(no sets adopted)'}${unknown.length ? `\n\ndeps not covered by set\n${[...new Set(unknown)].map(u => `- ${u}`).join('\n')}` : ''}`,
			);
		}
		if (blocks.length) {
			lines.push(`## ${repo}\n`);
			lines.push(...blocks, '');
		}
	}
}

const summary = `# Dependency-set audit\n\nRead-only, generated from the inventory. Manifests: ${stats.manifests} · set checks: ${stats.setsChecked} · missing: ${stats.missing} · version mismatch: ${stats.version} · type mismatch: ${stats.type} · unknown: ${stats.unknown} · one-off hits: ${stats.oneoff}\n\n`;
writeFileSync(OUT, summary + lines.join('\n'), 'utf8');
console.log(summary.trim());
console.log('wrote ' + OUT);
