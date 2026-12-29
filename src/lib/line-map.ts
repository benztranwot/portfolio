import type { LineColor } from './data/projects.ts';

type Point = [along: number, across: number];
type Orientation = 'horizontal' | 'vertical';

export type MapLine = { color: LineColor; path: string };
export type MapStation = {
	name: string;
	project?: string;
	color?: LineColor;
	x: number;
	y: number;
	width: number;
	height: number;
	label: { x: number; y: number; anchor: 'start' | 'middle' | 'end'; shift: number };
};
export type LineMap = { width: number; height: number; lines: MapLine[]; stations: MapStation[] };

const gap = 0.06;

const lines: { color: LineColor; points: Point[] }[] = [
	{
		color: 'blue',
		points: [
			[0, 0.12],
			[0.2, 0.44],
			[0.4, 0.3],
			[0.6, 0.1],
			[0.78, 0.1],
			[1, 0.44]
		]
	},
	{
		color: 'red',
		points: [
			[0, 0.5],
			[0.2, 0.5],
			[0.4, 0.36],
			[0.6, 0.5],
			[0.78, 0.5],
			[1, 0.5]
		]
	},
	{
		color: 'green',
		points: [
			[0, 0.9],
			[0.78, 0.9],
			[1, 0.56]
		]
	}
];

const labelWidth: Record<string, number> = {
	TradeWork: 78,
	'Clinic Management': 143,
	'Benz Portfolio': 108
};

const stops: { name: string; at: Point; on: LineColor[]; project?: string; below?: boolean }[] = [
	{ name: 'React Native', at: [0, 0.12], on: ['blue'], project: 'TradeWork' },
	{ name: 'React', at: [0, 0.5], on: ['red'], project: 'Clinic Management' },
	{ name: 'SvelteKit', at: [0, 0.9], on: ['green'], project: 'Benz Portfolio' },
	{ name: 'TypeScript', at: [0.2, 0.44], on: ['blue', 'red'], below: true },
	{ name: 'DaisyUI', at: [0.3, 0.9], on: ['green'] },
	{ name: 'ASP.NET Core', at: [0.4, 0.3], on: ['blue', 'red'] },
	{ name: 'PostgreSQL', at: [0.6, 0.1], on: ['blue'] },
	{ name: 'SQL Server', at: [0.6, 0.5], on: ['red'] },
	{ name: 'GraphQL', at: [0.6, 0.9], on: ['green'] },
	{ name: 'Redis', at: [0.78, 0.1], on: ['blue'] },
	{ name: 'Auth0', at: [0.78, 0.5], on: ['red'] },
	{ name: 'Hygraph', at: [0.78, 0.9], on: ['green'] },
	{ name: 'GitHub Actions', at: [1, 0.44], on: ['blue', 'red', 'green'] }
];

const frames = {
	horizontal: { width: 1100, height: 300, start: 172, length: 778, side: 32, span: 240 },
	vertical: { width: 350, height: 470, start: 24, length: 424, side: 16, span: 116 }
};

const row = 20;
const round = (value: number) => Math.round(value * 10) / 10;

export function buildLineMap(orientation: Orientation): LineMap {
	const frame = frames[orientation];
	const vertical = orientation === 'vertical';
	const along = (value: number) => frame.start + value * frame.length;
	const across = (value: number) => frame.side + value * frame.span;
	const join = (a: number, b: number) =>
		vertical ? `${round(b)} ${round(a)}` : `${round(a)} ${round(b)}`;

	const drawn = lines.map(({ color, points }, line) => {
		const first = along(points[0][0]) + (vertical ? line * row : 0);
		let path = `M${join(first, across(points[0][1]))}`;
		for (let index = 1; index < points.length; index++) {
			const a0 = index === 1 ? first : along(points[index - 1][0]);
			const b0 = across(points[index - 1][1]);
			const [a1, b1] = [along(points[index][0]), across(points[index][1])];
			const middle = (a0 + a1) / 2;
			const half = Math.abs(b1 - b0) / 2;
			path += `L${join(middle - half, b0)}L${join(middle + half, b1)}L${join(a1, b1)}`;
		}
		return { color, path };
	});

	const stations = stops.map(({ name, at, on, project, below }): MapStation => {
		const shared = on.length > 1;
		const spread = shared ? (on.length - 1) * gap * frame.span + 18 : 16;
		const peers = stops.filter((stop) => stop.at[0] === at[0]);
		const place = peers.findIndex((stop) => stop.name === name);
		const offset = at[0] === 0 ? place : place - (peers.length - 1) / 2;
		const shift = vertical && !shared ? offset * row : 0;
		const a = along(at[0]) + shift;
		const b = across(at[1]);
		const [x, y] = vertical ? [b, a] : [a, b];
		const [width, height] = shared ? (vertical ? [spread, 18] : [18, spread]) : [16, 16];
		const base = { name, project, color: shared ? undefined : on[0], x, y, width, height };

		if (vertical) {
			const shift = project ? labelWidth[project] : 0;
			return { ...base, label: { x: 160, y: y + 5, anchor: 'start', shift } };
		}
		if (at[0] === 0) return { ...base, label: { x: x - 20, y: y - 3, anchor: 'end', shift: 0 } };
		if (at[0] === 1)
			return { ...base, label: { x: x + 20, y: y + height / 2 - 3, anchor: 'start', shift: 0 } };
		if (below) return { ...base, label: { x, y: y + height + 16, anchor: 'middle', shift: 0 } };
		return { ...base, label: { x, y: y - 20, anchor: 'middle', shift: 0 } };
	});

	return { width: frame.width, height: frame.height, lines: drawn, stations };
}
