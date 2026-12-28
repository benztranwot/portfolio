export type LineColor = 'blue' | 'red' | 'green';

export type Project = {
	slug: string;
	name: string;
	color: LineColor;
	summary: string;
	stack: string;
	code: string;
	demo?: {
		url: string;
		note: string;
		logins?: { role: string; email: string }[];
		password?: string;
	};
	previous?: string;
};

export const tradework: Project = {
	slug: 'tradework',
	name: 'TradeWork',
	color: 'blue',
	summary:
		'A marketplace where homeowners post jobs and tradespeople bid on them. One codebase runs on iPhone, Android and the web.',
	stack: 'C#, ASP.NET Core, React Native, PostgreSQL, Redis, Docker',
	code: 'https://github.com/benztranwot/TradeWork',
	demo: {
		url: 'https://delightful-mushroom-02b1deb10.8.azurestaticapps.net',
		note: 'The free server sleeps when idle, so the demo can take about a minute to wake up.',
		logins: [
			{ role: 'client', email: 'demo.client@example.com' },
			{ role: 'pro', email: 'demo.pro@example.com' }
		],
		password: 'hashed123456'
	}
};

export const clinic: Project = {
	slug: 'clinic-management',
	name: 'Clinic Management',
	color: 'red',
	summary:
		'Referrals, booking and provider calendars in one app. Patients, front desk staff and providers each get their own view, with permissions checked on the server.',
	stack: 'C#, ASP.NET Core, React, TypeScript, SQL Server, Auth0',
	code: 'https://github.com/benztranwot/clinic-management-system',
	demo: {
		url: 'https://clinic-management-system-6phk.onrender.com',
		note: 'Sign up with an email address to get your own copy of the fictional records. The free demo can take about a minute to wake up.'
	}
};

export const portfolio: Project = {
	slug: 'portfolio',
	name: 'This website',
	color: 'green',
	summary:
		'My 2023 portfolio, rebuilt from the ground up. Every page is ready-made HTML, so it no longer depends on a content service.',
	stack: 'SvelteKit, TypeScript, Tailwind CSS, Playwright',
	code: 'https://github.com/benztranwot/portfolio',
	previous: 'https://benz-tran-tech.vercel.app'
};

export const projects = [tradework, clinic, portfolio];
