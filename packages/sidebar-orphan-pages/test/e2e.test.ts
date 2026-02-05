import { execSync } from 'node:child_process';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

describe('E2E: Starlight integration', () => {
	const fixtureDir = path.join(import.meta.dirname, 'fixture');

	beforeAll(() => {
		// Install dependencies in the fixture directory
		execSync('bun install', {
			cwd: fixtureDir,
			stdio: 'pipe',
		});
	});

	afterAll(() => {
		// Clean up build artifacts
		try {
			execSync('rm -rf dist .astro', {
				cwd: fixtureDir,
				stdio: 'pipe',
			});
		} catch {
			// Ignore cleanup errors
		}
	});

	it('should fail build when orphan pages exist', () => {
		expect(() => {
			execSync('bun run build', {
				cwd: fixtureDir,
				stdio: 'pipe',
				env: {
					...process.env,
					FAIL_ON_ORPHANS: 'true',
				},
			});
		}).toThrow();
	});

	it('should pass build when failOnOrphans is false', () => {
		// When failOnOrphans is false, build should succeed even with orphan pages
		expect(() => {
			execSync('bun run build', {
				cwd: fixtureDir,
				stdio: 'pipe',
				env: {
					...process.env,
					FAIL_ON_ORPHANS: 'false',
				},
			});
		}).not.toThrow();
	});
});
