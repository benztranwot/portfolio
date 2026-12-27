import type { LineColor } from './projects.ts';

export type UsedIn = LineColor | 'earlier';
export type Tool = { name: string; logo: string; color?: string; usedIn: UsedIn[] };

export const usedInLabels: Record<UsedIn, string> = {
	blue: 'TradeWork',
	red: 'Clinic Management',
	green: 'This website',
	earlier: 'Earlier work'
};

export const toolGroups: { title: string; tools: Tool[] }[] = [
	{
		title: 'Languages',
		tools: [
			{ name: 'C#', logo: 'csharp', color: '#9b4f96', usedIn: ['blue', 'red'] },
			{
				name: 'TypeScript',
				logo: 'typescript',
				color: '#3178c6',
				usedIn: ['blue', 'red', 'green']
			},
			{ name: 'JavaScript', logo: 'javascript', color: '#d6b400', usedIn: ['earlier'] },
			{ name: 'Python', logo: 'python', color: '#3f7cad', usedIn: ['earlier'] },
			{ name: 'C++', logo: 'cplusplus', color: '#2a73b8', usedIn: ['earlier'] }
		]
	},
	{
		title: 'Web and mobile',
		tools: [
			{ name: 'React', logo: 'react', color: '#149eca', usedIn: ['blue', 'red'] },
			{ name: 'Expo', logo: 'expo', usedIn: ['blue'] },
			{ name: 'SvelteKit', logo: 'svelte', color: '#ff3e00', usedIn: ['green'] },
			{ name: 'Tailwind CSS', logo: 'tailwindcss', color: '#06a6c7', usedIn: ['red', 'green'] },
			{ name: 'Next.js', logo: 'nextdotjs', usedIn: ['earlier'] }
		]
	},
	{
		title: 'Backend',
		tools: [
			{ name: 'ASP.NET Core', logo: 'dotnet', color: '#7a5af0', usedIn: ['blue', 'red'] },
			{ name: 'Auth0', logo: 'auth0', color: '#eb5424', usedIn: ['red'] },
			{ name: 'Express', logo: 'express', usedIn: ['earlier'] },
			{ name: 'GraphQL', logo: 'graphql', color: '#e10098', usedIn: ['earlier'] }
		]
	},
	{
		title: 'Data',
		tools: [
			{ name: 'PostgreSQL', logo: 'postgresql', color: '#4a7fc1', usedIn: ['blue'] },
			{ name: 'SQL Server', logo: 'microsoftsqlserver', color: '#d0393b', usedIn: ['red'] },
			{ name: 'Redis', logo: 'redis', color: '#e8443a', usedIn: ['blue'] },
			{ name: 'MongoDB', logo: 'mongodb', color: '#3f9e47', usedIn: ['earlier'] },
			{ name: 'TensorFlow', logo: 'tensorflow', color: '#f07b00', usedIn: ['earlier'] }
		]
	},
	{
		title: 'Running it',
		tools: [
			{ name: 'Docker', logo: 'docker', color: '#2496ed', usedIn: ['blue', 'red'] },
			{
				name: 'GitHub Actions',
				logo: 'githubactions',
				color: '#2088ff',
				usedIn: ['blue', 'red', 'green']
			},
			{ name: 'Azure', logo: 'microsoftazure', color: '#1683d8', usedIn: ['blue', 'red'] },
			{ name: 'nginx', logo: 'nginx', color: '#0a9a48', usedIn: ['blue', 'red'] }
		]
	},
	{
		title: 'Testing and monitoring',
		tools: [
			{ name: 'k6', logo: 'k6', color: '#7d64ff', usedIn: ['blue'] },
			{ name: 'Playwright', logo: 'playwright', color: '#2ead33', usedIn: ['red', 'green'] },
			{ name: 'Prometheus', logo: 'prometheus', color: '#e6522c', usedIn: ['blue'] },
			{ name: 'Grafana', logo: 'grafana', color: '#f46800', usedIn: ['blue'] }
		]
	}
];
