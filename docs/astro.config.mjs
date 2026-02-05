import starlightSidebarOrphanPages from '@albertocavalcante/starlight-sidebar-orphan-pages';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: process.env.SITE || 'https://albertocavalcante.github.io',
	base: process.env.BASE || '/starlight-plugins',
	integrations: [
		starlight({
			title: 'Starlight Plugins',
			description: 'A collection of plugins for Astro Starlight documentation sites',
			social: {
				github: 'https://github.com/albertocavalcante/starlight-plugins',
			},
			customCss: ['./src/styles/custom.css'],
			plugins: [
				// Dogfooding: Use our own plugin to validate docs
				starlightSidebarOrphanPages({
					failOnOrphans: true,
				}),
			],
			sidebar: [
				{ slug: 'index', label: 'Home' },
				{
					label: 'Sidebar Orphan Pages',
					items: [
						{ slug: 'sidebar-orphan-pages/getting-started', label: 'Getting Started' },
						{ slug: 'sidebar-orphan-pages/configuration', label: 'Configuration' },
						{ slug: 'sidebar-orphan-pages/examples', label: 'Examples' },
					],
				},
			],
		}),
	],
});
