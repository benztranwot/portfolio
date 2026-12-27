import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import adapter from '@sveltejs/adapter-vercel';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

// The theme script in app.html runs before the first paint, so the CSP has to allow it by hash.
const themeScript = /<script>([\s\S]*?)<\/script>/.exec(
	readFileSync('src/app.html', 'utf8').replaceAll('\r\n', '\n')
)?.[1];
if (!themeScript) throw new Error('The theme script is missing from src/app.html');
const themeHash = createHash('sha256').update(themeScript).digest('base64');

export default defineConfig({
	plugins: [
		tailwindcss(),
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			paths: { origin: 'https://quantrantech.vercel.app' },
			csp: {
				directives: {
					'default-src': ['self'],
					'script-src': ['self', `sha256-${themeHash}`],
					'style-src': ['self', 'unsafe-inline'],
					'img-src': ['self', 'data:'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['none']
				}
			}
		})
	],
	test: {
		include: ['src/**/*.test.ts'],
		environment: 'node',
		expect: { requireAssertions: true }
	}
});
