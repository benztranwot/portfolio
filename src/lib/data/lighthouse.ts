export type Measurement = { name: string; before: string; after: string };

export const measurements: Measurement[] = [
	{ name: 'Accessibility', before: '86', after: '100' },
	{ name: 'Performance', before: '98', after: '100' },
	{ name: 'Best practices', before: '100', after: '100' },
	{ name: 'SEO', before: '100', after: '100' },
	{ name: 'Largest Contentful Paint', before: '2.2 s', after: '0.9 s' },
	{ name: 'Page weight', before: '511 KB', after: '162 KB' }
];
