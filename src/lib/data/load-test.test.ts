import { describe, expect, it } from 'vitest';
import { barWidth, formatMilliseconds, formatRequests, steps } from './load-test.ts';

describe('load test steps', () => {
	it('only marks running parts as the bottleneck', () => {
		for (const { limitedBy, running } of steps) {
			expect(limitedBy.length).toBeGreaterThan(0);
			expect(running).toEqual(expect.arrayContaining(limitedBy));
		}
	});

	it('has a baseline without earlier values and a change in every later step', () => {
		const [baseline, ...later] = steps;
		expect(baseline.requestsPerSecond.before).toBeUndefined();
		expect(baseline.feedP95.before).toBeUndefined();
		for (const { change, requestsPerSecond, feedP95 } of later) {
			expect(change).toBeTruthy();
			expect(requestsPerSecond.before).toBeDefined();
			expect(feedP95.before).toBeDefined();
		}
	});

	it('uses a unique id for each step', () => {
		expect(new Set(steps.map(({ id }) => id)).size).toBe(steps.length);
	});
});

describe('formatting', () => {
	it('marks rounded request rates', () => {
		expect(formatRequests({ after: 5400, approximate: true }, 5400)).toBe('About 5,400');
		expect(formatRequests({ after: 411 }, 411)).toBe('411');
	});

	it('adds the unit to response times', () => {
		expect(formatMilliseconds(15754)).toBe('15,754 ms');
	});

	it('scales bars to the larger of the two values', () => {
		expect(barWidth(25, { before: 100, after: 25 })).toBe(25);
		expect(barWidth(100, { before: 100, after: 25 })).toBe(100);
		expect(barWidth(7, { after: 7 })).toBe(100);
	});
});
