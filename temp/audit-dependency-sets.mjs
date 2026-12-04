#!/usr/bin/env node
// Audit the decision-file mapping against the committed inventory and Registry sets.
// Read-only inputs: dependency-set records, the decision attachment, and inputs.json.
// Never opens a package manifest; writes only temp/audit-dependency-sets.md.
import { readFileSync, readdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import prettier from 'prettier';

const WORKSPACE = process.env.WORKSPACE || process.cwd();
const REGISTRY = join(WORKSPACE, 'checkouts/registry');
const MANAGEMENT = join(WORKSPACE, 'checkouts/management');
const DATA = join(REGISTRY, 'temp/data');
const RECORDS = join(REGISTRY, '_records/dependency-sets');
const DECISIONS = join(
	MANAGEMENT,
	'_backlog/3-now/plan-poc-manifest-registry/plan__dependency-sets-decisions.md',
);
const OUT = join(REGISTRY, 'temp/audit-dependency-sets.md');

function parseFields(text) {
	const lines = text.split(/\r?\n/);
	const fields = new Map();
	for (let i = 0; i < lines.length; i++) {
		const match = lines[i].match(/^\*\*(.+?):\*\*\s*(.*)$/);
		if (!match) continue;
		const key = match[1];
		const inline = match[2].trim();
		if (inline) {
			fields.set(key, inline.replace(/^`|`$/g, ''));
			continue;
		}
		const values = [];
		for (let j = i + 1; j < lines.length && !/^\*\*/.test(lines[j]); j++) {
			const item = lines[j].match(/^- `([^`]+)`\s*$/);
			if (item) values.push(item[1]);
		}
		fields.set(key, values);
	}
	return fields;
}

function parseSetRecord(file) {
	const text = readFileSync(join(RECORDS, file), 'utf8');
	const name = text.match(/^## Dependency Set: (.+)$/m)?.[1];
	const f = parseFields(text);
	const parseMembers = key =>
		(f.get(key) || []).map(value => {
			const at = value.lastIndexOf('@');
			return { name: value.slice(0, at), version: value.slice(at + 1), kind: key };
		});
	return {
		name,
		target: f.get('Target'),
		packageManager: f.get('PackageManager'),
		dependencies: parseMembers('Dependencies'),
		peerDependencies: parseMembers('PeerDependencies'),
		devDependencies: parseMembers('DevDependencies'),
	};
}

function rowsBetween(text, startHeading, endHeading) {
	const start = text.indexOf(startHeading);
	if (start < 0) throw new Error(`Decision section not found: ${startHeading}`);
	const tail = text.slice(start + startHeading.length);
	const end = endHeading ? tail.indexOf(endHeading) : -1;
	return (end < 0 ? tail : tail.slice(0, end))
		.split(/\r?\n/)
		.filter(line => line.trim().startsWith('|'))
		.map(line =>
			line
				.trim()
				.split('|')
				.slice(1, -1)
				.map(cell => cell.trim()),
		)
		.filter(
			cells =>
				cells.length >= 2 &&
				!cells[0].startsWith('-') &&
				!['Root', 'Package', 'Name'].includes(cells[0]),
		);
}

function parseRootMap(text) {
	const map = new Map();
	for (const [repo, value] of rowsBetween(
		text,
		'### 3.1 Repo roots (20)',
		'### 3.2 Packages (60)',
	)) {
		map.set(repo, value === '—' ? [] : value.split(',').map(x => x.trim()));
	}
	return map;
}

function parsePackageMap(text) {
	const map = new Map();
	for (const [group, value] of rowsBetween(
		text,
		'### 3.2 Packages (60)',
		'## 4. Decisions carried in',
	)) {
		const parts = group.split(',').map(x => x.trim());
		const firstSlash = parts[0].indexOf('/');
		if (firstSlash < 1) throw new Error(`Malformed package mapping row: ${group}`);
		const repo = parts[0].slice(0, firstSlash);
		const firstPath = parts[0].slice(firstSlash + 1);
		const parent = firstPath.includes('/') ? firstPath.slice(0, firstPath.lastIndexOf('/')) : '';
		const paths = [
			firstPath,
			...parts.slice(1).map(p => (p.includes('/') || !parent ? p : `${parent}/${p}`)),
		];
		const sets =
			value === '—' ? [] : value.split(',').map(x => x.trim().replace(/\s+\(candidate\)$/, ''));
		for (const p of paths) map.set(`${repo}/${p.replace(/^\/+/, '')}`, sets);
	}
	return map;
}

function parseOneOffs(text) {
	const map = new Map();
	for (const [name, versionsCell] of rowsBetween(
		text,
		'## 2. One-offs — informal, not enforced',
		'## 3. Set-to-manifest mapping',
	)) {
		const versions = [...versionsCell.matchAll(/`([^`]+)`/g)].map(m => m[1]);
		map.set(name.replace(/^`|`$/g, ''), new Set(versions));
	}
	return map;
}

function parseCandidateSets(text) {
	const map = new Map();
	for (const [name, target, membersCell] of rowsBetween(
		text,
		'### 1.2 Proposed sets — pending approval',
		'## 2. One-offs — informal, not enforced',
	)) {
		const candidate = { target, dependencies: [], peerDependencies: [], devDependencies: [] };
		for (const match of membersCell.matchAll(/\b(dep|peer|dev):\s*((?:`[^`]+`(?:,\s*)?)+)/g)) {
			const kind = { dep: 'dependencies', peer: 'peerDependencies', dev: 'devDependencies' }[
				match[1]
			];
			for (const member of match[2].matchAll(/`([^`]+)`/g)) {
				const value = member[1];
				const at = value.lastIndexOf('@');
				candidate[kind].push({ name: value.slice(0, at), version: value.slice(at + 1), kind });
			}
		}
		map.set(name.replace(/\s+\(candidate\)$/, ''), candidate);
	}
	return map;
}

const decisions = readFileSync(DECISIONS, 'utf8');
const rootMap = parseRootMap(decisions);
const packageMap = parsePackageMap(decisions);
const oneOffs = parseOneOffs(decisions);
const candidateSets = parseCandidateSets(decisions);
const setFiles = readdirSync(RECORDS)
	.filter(f => f.endsWith('.art'))
	.sort();
const sets = new Map(
	setFiles.map(file => {
		const record = parseSetRecord(file);
		return [record.name, record];
	}),
);
const unused = new Map([['art-md/libs/parser', new Set(['@purrception/lang-ts-extract'])]]);
const kinds = ['dependencies', 'devDependencies', 'peerDependencies'];
const stats = {
	manifests: 0,
	roots: 0,
	packages: 0,
	mapped: 0,
	unmapped: 0,
	setChecks: 0,
	ok: 0,
	missing: 0,
	versionMismatch: 0,
	typeMismatch: 0,
	setConflict: 0,
	unknown: 0,
	oneOffMatch: 0,
	oneOffVersionMismatch: 0,
	excludedUnused: 0,
	mappingErrors: 0,
	candidateChecks: 0,
	candidateExact: 0,
	candidateMissing: 0,
	candidateVersionMismatch: 0,
	candidateTypeMismatch: 0,
};
const usage = new Map([...sets.keys()].map(name => [name, 0]));
const candidateUsage = new Map([...candidateSets.keys()].map(name => [name, 0]));
const report = [];
const mappingErrors = [];

for (const owner of readdirSync(DATA).sort()) {
	const ownerDir = join(DATA, owner);
	if (!statSync(ownerDir).isDirectory()) continue;
	for (const repo of readdirSync(ownerDir).sort()) {
		if (repo === 'workspace-tooling') continue;
		const inventoryFile = join(ownerDir, repo, 'inputs.json');
		if (!existsSync(inventoryFile)) continue;
		const inventory = JSON.parse(readFileSync(inventoryFile, 'utf8'));
		if (inventory.schemaVersion !== 2)
			mappingErrors.push(`${repo}: unsupported inventory schemaVersion ${inventory.schemaVersion}`);
		const blocks = [];
		const manifests = [...inventory.manifests].sort((a, b) => a.path.localeCompare(b.path));
		for (const m of manifests) {
			stats.manifests++;
			const isRoot = m.path === 'package.json';
			const key = isRoot ? repo : `${repo}/${m.path.replace(/\/package\.json$/, '')}`;
			if (isRoot) stats.roots++;
			else stats.packages++;
			const adopted = isRoot ? rootMap.get(repo) : packageMap.get(key);
			if (adopted === undefined) {
				stats.unmapped++;
				mappingErrors.push(`No mapping row for ${key}`);
			} else {
				stats.mapped++;
			}
			const selectedSets = adopted || [];
			const actual = new Map();
			for (const kind of kinds) {
				for (const [name, version] of Object.entries(m[kind] || {})) {
					const entries = actual.get(name) || [];
					entries.push({ kind, version });
					actual.set(name, entries);
				}
			}
			const expected = new Map();
			const candidateNames = new Set();
			const candidateLines = [];
			for (const setName of selectedSets) {
				const set = sets.get(setName);
				if (!set) {
					const candidate = candidateSets.get(setName);
					if (candidate) {
						if (candidate.target !== (isRoot ? 'repo' : 'package'))
							mappingErrors.push(`${key}: target mismatch for candidate ${setName}`);
						candidateUsage.set(setName, (candidateUsage.get(setName) || 0) + 1);
						const results = [];
						for (const kind of kinds) {
							for (const member of candidate[kind]) {
								candidateNames.add(member.name);
								stats.candidateChecks++;
								const actuals = actual.get(member.name) || [];
								if (!actuals.length) {
									results.push(`${member.name} would be added (${kind} ${member.version})`);
									stats.candidateMissing++;
								} else if (actuals.some(a => a.kind === kind && a.version === member.version)) {
									stats.candidateExact++;
								} else {
									const sameKind = actuals.find(a => a.kind === kind);
									if (sameKind) {
										results.push(
											`${member.name} version ${sameKind.version} → ${member.version} (${kind})`,
										);
										stats.candidateVersionMismatch++;
									} else {
										results.push(
											`${member.name} kind ${actuals.map(a => a.kind).join('/')} → ${kind} (${member.version})`,
										);
										stats.candidateTypeMismatch++;
									}
								}
							}
						}
						candidateLines.push(
							`- Candidate ${setName} — ${results.length ? results.join('; ') : 'exact match'}`,
						);
						continue;
					}
					mappingErrors.push(`${key}: unknown set ${setName}`);
					continue;
				}
				if (set.target !== (isRoot ? 'repo' : 'package'))
					mappingErrors.push(`${key}: target mismatch for ${setName}`);
				usage.set(setName, (usage.get(setName) || 0) + 1);
				stats.setChecks++;
				for (const kind of kinds) {
					for (const member of set[kind]) {
						const entries = expected.get(member.name) || [];
						entries.push({ ...member, set: setName });
						expected.set(member.name, entries);
					}
				}
			}
			const setLines = [];
			for (const setName of selectedSets) {
				const set = sets.get(setName);
				if (!set) continue;
				const results = [];
				for (const kind of kinds) {
					for (const member of set[kind]) {
						if (unused.get(key)?.has(member.name)) {
							results.push(`${member.name} excluded as unused by decision`);
							stats.excludedUnused++;
							continue;
						}
						const actuals = actual.get(member.name) || [];
						if (actuals.length === 0) {
							results.push(`${member.name} is added (${kind} ${member.version})`);
							stats.missing++;
							continue;
						}
						const exact = actuals.some(a => a.kind === kind && a.version === member.version);
						if (exact) {
							stats.ok++;
							continue;
						}
						const sameKind = actuals.find(a => a.kind === kind);
						if (sameKind) {
							results.push(
								`${member.name} version ${sameKind.version} → ${member.version} (${kind})`,
							);
							stats.versionMismatch++;
						} else {
							results.push(
								`${member.name} kind ${actuals.map(a => a.kind).join('/')} → ${kind} (${member.version})`,
							);
							stats.typeMismatch++;
						}
					}
				}
				setLines.push(`- ${setName} — ${results.length ? results.join('; ') : 'OK'}`);
			}
			for (const [name, reqs] of expected) {
				const signatures = new Set(reqs.map(r => `${r.kind}:${r.version}`));
				if (signatures.size > 1) {
					setLines.push(
						`- SET CONFLICT ${name}: ${reqs.map(r => `${r.set}=${r.kind}@${r.version}`).join(', ')}`,
					);
					stats.setConflict++;
				}
			}
			const claimed = new Set([...expected.keys(), ...candidateNames]);
			const exclusions = unused.get(key) || new Set();
			const oneOffLines = [];
			const uncovered = [];
			for (const [name, actuals] of actual) {
				if (claimed.has(name)) continue;
				if (exclusions.has(name)) {
					oneOffLines.push(`${name} excluded as unused by decision`);
					stats.excludedUnused++;
					continue;
				}
				const allowed = oneOffs.get(name);
				for (const a of actuals) {
					if (allowed) {
						if (allowed.has(a.version)) {
							oneOffLines.push(`${name}@${a.version} (${a.kind})`);
							stats.oneOffMatch++;
						} else {
							oneOffLines.push(
								`${name}@${a.version} (${a.kind}) — one-off version not listed; expected ${[...allowed].join(', ')}`,
							);
							stats.oneOffVersionMismatch++;
						}
					} else {
						uncovered.push(`${name}@${a.version} (${a.kind})`);
						stats.unknown++;
					}
				}
			}
			const shortPath = isRoot ? 'repo root' : m.path.replace(/\/package\.json$/, '');
			blocks.push(
				`### ${shortPath} – ${m.path}\nis\n${setLines.length ? setLines.join('\n') : '(no sets adopted)'}${candidateLines.length ? `\n\ncandidate sets\n${candidateLines.join('\n')}` : ''}${oneOffLines.length ? `\n\none-offs covered\n${oneOffLines.map(x => `- ${x}`).join('\n')}` : ''}${uncovered.length ? `\ndeps not covered by set\n${uncovered.map(x => `- ${x}`).join('\n')}` : ''}`,
			);
		}
		if (blocks.length) report.push(`## ${repo}\n\n${blocks.join('\n\n')}`);
	}
}

const unusedSets = [...usage].filter(([, count]) => count === 0).map(([name]) => name);
const unusedCandidateSets = [...candidateUsage]
	.filter(([, count]) => count === 0)
	.map(([name]) => name);
stats.mappingErrors = mappingErrors.length;
const summary = `# Dependency-set audit\n\nInventory-derived, read-only audit; source manifests are never opened. All missing members and candidate differences are proposals for review, not authorization to edit manifests. Scope: ${stats.roots} roots + ${stats.packages} packages = ${stats.manifests} manifests; ${stats.mapped} mapped, ${stats.unmapped} missing mapping rows. Existing-set mapping checks: ${stats.setChecks} · exact: ${stats.ok} · missing: ${stats.missing} · version mismatch: ${stats.versionMismatch} · type mismatch: ${stats.typeMismatch} · conflicting set pins/kinds: ${stats.setConflict} · candidate checks: ${stats.candidateChecks} (exact ${stats.candidateExact}, would add ${stats.candidateMissing}, version ${stats.candidateVersionMismatch}, kind ${stats.candidateTypeMismatch}) · one-off matches: ${stats.oneOffMatch} · one-off version mismatches: ${stats.oneOffVersionMismatch} · unused exclusions: ${stats.excludedUnused} · uncovered dependencies: ${stats.unknown}.\n\n## Mapping and configuration issues\n\n${[...mappingErrors.map(x => `- ${x}`), ...unusedSets.map(x => `- No adopters assigned to set: ${x}`), ...unusedCandidateSets.map(x => `- No adopters mapped to candidate set: ${x}`)].join('\n') || '- None.'}\n\n`;
const config = await prettier.resolveConfig(OUT);
const formatted = await prettier.format(summary + report.join('\n\n'), {
	...config,
	filepath: OUT,
});
writeFileSync(OUT, formatted, 'utf8');
console.log(summary.split('\n')[2]);
console.log(`Wrote ${OUT}`);
