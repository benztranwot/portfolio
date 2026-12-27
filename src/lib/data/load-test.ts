export const stations = ['Users', 'nginx', 'API', 'Redis', 'PgBouncer', 'PostgreSQL'] as const;
export type Station = (typeof stations)[number];

export type Metric = { before?: number; after: number; approximate?: boolean };

export type Step = {
	id: string;
	label: string;
	title: string;
	load: string;
	change?: string;
	bottleneck: string;
	limitedBy: Station[];
	running: Station[];
	apiInstances: 1 | 3;
	requestsPerSecond: Metric;
	feedP95: Metric;
	report: string;
};

const reports = 'https://github.com/benztranwot/TradeWork/blob/main/docs/perf/';

export const steps: Step[] = [
	{
		id: 'baseline',
		label: 'Baseline',
		title: 'Every feed request reads the whole table',
		load: '50 users',
		bottleneck:
			'Each request scans the whole table and sorts every open job to return 20. PostgreSQL hits its CPU limit while the API averages below 10%.',
		limitedBy: ['PostgreSQL'],
		running: ['Users', 'API', 'PostgreSQL'],
		apiInstances: 1,
		requestsPerSecond: { after: 7 },
		feedP95: { after: 15754 },
		report: `${reports}baseline.md`
	},
	{
		id: 'indexes',
		label: 'Indexes',
		title: 'Indexes and cursor paging',
		load: '50 users, before and after',
		change:
			'Two indexes match the feed’s sort order, and each page continues after the last job shown instead of skipping rows. The first page now reads 25 blocks instead of 25,187.',
		bottleneck: 'With 200 users, the API runs into PostgreSQL’s limit of 100 connections.',
		limitedBy: ['PostgreSQL'],
		running: ['Users', 'API', 'PostgreSQL'],
		apiInstances: 1,
		requestsPerSecond: { before: 7, after: 52 },
		feedP95: { before: 15754, after: 23 },
		report: `${reports}feed-index.md`
	},
	{
		id: 'pooling',
		label: 'Connection pool',
		title: 'Twenty shared database connections',
		load: '400 users, before and after',
		change:
			'PgBouncer sits between the API and the database and shares 20 connections. PostgreSQL no longer refuses any.',
		bottleneck: 'The single API instance reaches its CPU limit in bursts with 800 users.',
		limitedBy: ['API'],
		running: ['Users', 'API', 'PgBouncer', 'PostgreSQL'],
		apiInstances: 1,
		requestsPerSecond: { before: 379, after: 411 },
		feedP95: { before: 516, after: 25 },
		report: `${reports}connection-pooling.md`
	},
	{
		id: 'instances',
		label: 'Three APIs',
		title: 'Three API instances behind nginx',
		load: '800 users, before and after',
		change:
			'The API keeps no sessions, so any instance can answer any request. nginx passes requests to three of them in turn.',
		bottleneck: 'Between 1,500 and 1,800 users, database CPU is the limit again.',
		limitedBy: ['PostgreSQL'],
		running: ['Users', 'nginx', 'API', 'PgBouncer', 'PostgreSQL'],
		apiInstances: 3,
		requestsPerSecond: { before: 809, after: 824 },
		feedP95: { before: 99, after: 21 },
		report: `${reports}load-balancer.md`
	},
	{
		id: 'cache',
		label: 'Feed cache',
		title: 'Feed pages kept in Redis for 5 seconds',
		load: '1,500 users before, 5,400 after: the largest sizes that met every target in 2 of 3 runs',
		change:
			'Many pros read the same pages, so 99% of feed requests no longer run their own database query. The cost: a new job can show up a few seconds late.',
		bottleneck:
			'The API instances and the database now reach their CPU limits at about the same load.',
		limitedBy: ['API', 'PostgreSQL'],
		running: [...stations],
		apiInstances: 3,
		requestsPerSecond: { before: 1500, after: 5400, approximate: true },
		feedP95: { before: 109, after: 75 },
		report: `${reports}feed-cache.md`
	},
	{
		id: 'cpu-time',
		label: 'Less CPU',
		title: 'Less CPU time for each request',
		load: '5,100 users before, 7,500 after: the largest sizes that met every target in 2 of 3 runs',
		change:
			'Prepared statements, feed pages stored as ready-to-send JSON, and more reused connections in nginx. p95 is higher here because each version runs at its own limit. The largest size that passed all three runs was 6,900 users, at about 7,000 requests per second.',
		bottleneck: 'The API instances are closest to their CPU limit. Larger sizes weren’t tested.',
		limitedBy: ['API'],
		running: [...stations],
		apiInstances: 3,
		requestsPerSecond: { before: 5150, after: 7500, approximate: true },
		feedP95: { before: 62, after: 103 },
		report: `${reports}cpu-time.md`
	}
];

const number = new Intl.NumberFormat('en-US');

export function formatRequests({ approximate }: Metric, value: number): string {
	return `${approximate ? 'About ' : ''}${number.format(value)}`;
}

export function formatMilliseconds(value: number): string {
	return `${number.format(value)} ms`;
}

export function barWidth(value: number, { before = 0, after }: Metric): number {
	return (value / Math.max(before, after)) * 100;
}
