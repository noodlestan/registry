// Temporary, untracked helper — migrate-dependency-sets Step 2.
// Reads ONLY the inventory JSON files under temp/data/ and prints LOOSE,
// overlapping, redundant classification suggestions for human curation.
// It never optimizes, deduplicates, selects winners, or writes records.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dataRoot = join(here, 'data');

function walk(dir, out = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, out);
		else if (name === 'inputs.json') out.push(p);
	}
	return out;
}

// Loose keyword -> cluster signal map. Presence of a dependency name is the
// evidence; classification is a SUGGESTION only.
const clusterSignals = {
	astro: ['astro'],
	vite: ['vite', '@vitejs/plugin-solid', 'vite-plugin-solid', '@vitejs/plugin-react'],
	solid: [
		'solid-js',
		'babel-preset-solid',
		'solid-testing-library',
		'@solidjs/router',
		'@solidjs/meta',
	],
	react: ['react', 'react-dom', '@types/react'],
	typescript: ['typescript', 'ts-node', 'tsx'],
	test: ['vitest', 'jest', '@vitest/coverage-v8', 'jsdom'],
	lint: ['eslint', 'prettier', '@biomejs/biome', 'husky'],
	docs: ['typedoc', 'documentation'],
	build: ['esbuild', 'rollup', 'tsup', 'unbuild', 'turbo', 'lefthook'],
	commander: ['commander'],
};

function depsOf(m) {
	const all = {};
	for (const key of ['dependencies', 'peerDependencies', 'devDependencies']) {
		const map = m[key];
		if (map) for (const [name, version] of Object.entries(map)) all[name] = { version, kind: key };
	}
	return all;
}

const files = walk(dataRoot).sort();
console.log(
	`# Loose suggestions from ${files.length} inventory files (schemaVersion checked per file)\n`,
);

for (const file of files) {
	const inv = JSON.parse(readFileSync(file, 'utf8'));
	if (inv.schemaVersion !== 2) {
		console.log(
			`!! ${file} has schemaVersion ${inv.schemaVersion} — STOP on unsupported version.\n`,
		);
		continue;
	}
	const repo = inv.repositoryCanonical;
	console.log(`## Repository: ${repo} (${inv.checkout.path})`);
	for (const issue of inv.issues ?? []) console.log(`   [issue] ${issue.code}: ${issue.message}`);
	for (const m of inv.manifests) {
		const deps = depsOf(m);
		const depNames = Object.keys(deps).sort();
		const pkg = m.packageRecord?.identity ?? null;
		const isRoot = m.path === 'package.json';

		// --- loose type suggestions (overlapping, evidence exposed) ---
		const typeSuggestions = [];
		if (isRoot) typeSuggestions.push('app/root-repo (SUGGESTION: root manifest)');
		if (m.private === true) typeSuggestions.push('private (observed: private=true)');
		if (pkg?.published === true)
			typeSuggestions.push('library (SUGGESTION: package record published=true)');
		if (pkg && pkg.published !== true && !isRoot)
			typeSuggestions.push('internal-package (SUGGESTION: package record, not published)');
		if (depNames.includes('commander'))
			typeSuggestions.push('cli (SUGGESTION: depends on commander)');
		if (m.keywords?.length) typeSuggestions.push(`keywords=[${m.keywords.join(', ')}]`);

		// --- loose cluster suggestions (overlap allowed) ---
		const clusters = [];
		for (const [cluster, signals] of Object.entries(clusterSignals)) {
			const hits = depNames.filter(n => signals.includes(n));
			if (hits.length) {
				const evidence = hits.map(h => `${h}@${deps[h].version} (${deps[h].kind})`);
				clusters.push(`${cluster}: ${evidence.join(', ')}`);
			}
		}

		const decls = (m.dependencySetDeclarations ?? [])
			.map(
				d =>
					`${d.path} [${Object.entries(d.fields)
						.map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(' | ') : v}`)
						.join('; ')}]`,
			)
			.join('; ');

		console.log(
			`   - manifest: ${m.path} | canonical: ${m.canonical ?? 'null'} | version: ${m.version ?? 'null'} | record: ${pkg?.name ?? '-'} | packageFile-owner: ${pkg?.owner ?? '-'}`,
		);
		console.log(`     type-suggestions: ${typeSuggestions.join(' ; ') || '(none)'}`);
		console.log(`     cluster-suggestions: ${clusters.join(' ; ') || '(none)'}`);
		console.log(
			`     dependencies (${depNames.length}): ${depNames.map(n => `${n}@${deps[n].version}[${deps[n].kind}]`).join(', ') || '(none)'}`,
		);
		if (decls) console.log(`     legacy Package Dependency Set declarations: ${decls}`);
		console.log(`     source: ${inv.checkout.path}/${m.path}`);
		console.log();
	}
	console.log();
}
