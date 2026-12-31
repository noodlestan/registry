#!/usr/bin/env node
// Mint a GitHub App installation token for the Indexer refresh.
//
// Usage:
//   node scripts/mint-installation-token.mjs <pem-path> <client-id> <installation-id>
//
// Prints only the token to stdout (capture it into GITHUB_TOKEN; never log it).
// Run from the Registry root. See noodlestan/commons cli/indexer/knowledge/design/installation.md for setup and rationale.
import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';

const [pemPath, clientId, installationId] = process.argv.slice(2);
if (!pemPath || !clientId || !installationId) {
	console.error('usage: node mint-installation-token.mjs <pem-path> <client-id> <installation-id>');
	process.exit(2);
}

const now = Math.floor(Date.now() / 1000);
const b64url = value => Buffer.from(value).toString('base64url');
const unsigned = [
	b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' })),
	b64url(JSON.stringify({ iss: clientId, iat: now - 60, exp: now + 540 })),
].join('.');

const signer = createSign('RSA-SHA256');
signer.update(unsigned);
const jwt = `${unsigned}.${b64url(signer.sign(readFileSync(pemPath, 'utf8')))}`;

const response = await fetch(
	`https://api.github.com/app/installations/${installationId}/access_tokens`,
	{
		method: 'POST',
		headers: {
			Authorization: `Bearer ${jwt}`,
			Accept: 'application/vnd.github+json',
		},
	},
);
const body = await response.json();
if (!response.ok) {
	console.error(`mint failed HTTP ${response.status}: ${JSON.stringify(body)}`);
	process.exit(1);
}
process.stdout.write(body.token);
