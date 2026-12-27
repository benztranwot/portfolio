import { describe, expect, it } from 'vitest';
import { buildLineMap } from './line-map.ts';

describe.each(['horizontal', 'vertical'] as const)('%s line map', (orientation) => {
	const map = buildLineMap(orientation);

	it('draws one continuous path for each project', () => {
		expect(map.lines.map(({ color }) => color)).toEqual(['blue', 'red', 'green']);
		for (const { path } of map.lines) expect(path).toMatch(/^M[\d.]+ [\d.]+(L[\d.]+ [\d.]+)+$/);
	});

	it('keeps every station inside the frame', () => {
		for (const { x, y } of map.stations) {
			expect(x).toBeGreaterThan(0);
			expect(x).toBeLessThan(map.width);
			expect(y).toBeGreaterThan(0);
			expect(y).toBeLessThan(map.height);
		}
	});

	it('marks shared skills as interchanges', () => {
		const shared = map.stations.filter(({ color }) => !color).map(({ name }) => name);
		expect(shared).toEqual(['TypeScript', 'ASP.NET Core', 'GitHub Actions']);
	});

	it('starts each line at its first station', () => {
		for (const { color, path } of map.lines) {
			const first = map.stations.find((station) => station.project && station.color === color);
			const [x, y] = path.slice(1).split('L')[0].split(' ').map(Number);
			expect(x).toBeCloseTo(first?.x ?? NaN, 0);
			expect(y).toBeCloseTo(first?.y ?? NaN, 0);
		}
	});
});
