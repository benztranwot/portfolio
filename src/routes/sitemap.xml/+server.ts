import { projects } from '#lib/data/projects.ts';
import { site } from '#lib/data/site.ts';

export const prerender = true;

export function GET(): Response {
	const paths = [
		'/',
		...projects.flatMap(({ slug }) => (slug ? [`/work/${slug}`] : [])),
		'/archive'
	];
	const urls = paths.map((path) => `\t<url><loc>${site.origin}${path}</loc></url>`).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(xml, { headers: { 'content-type': 'application/xml' } });
}
