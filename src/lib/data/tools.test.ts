import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { toolGroups } from './tools.ts';

const tools = toolGroups.flatMap((group) => group.tools);

it('has a logo for every tool', () => {
	const sprite = readFileSync('static/logos.svg', 'utf8');
	for (const { logo } of tools) expect(sprite).toContain(`<symbol id="${logo}"`);
});

it('lists every tool once and says where it was used', () => {
	expect(new Set(tools.map(({ name }) => name)).size).toBe(tools.length);
	for (const { usedIn } of tools) expect(usedIn.length).toBeGreaterThan(0);
});
