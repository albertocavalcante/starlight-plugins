import starlightSidebarOrphanPages from '@albertocavalcante/starlight-sidebar-orphan-pages';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

// Read config from environment to control test behavior
const failOnOrphans = process.env.FAIL_ON_ORPHANS !== 'false';

export default defineConfig({
	integrations: [
		starlight({
			title: 'Test Fixture',
			plugins: [
				starlightSidebarOrphanPages({
					failOnOrphans,
					logLevel: 'error',
				}),
			],
			// Note: orphan.mdx is NOT in this sidebar, so build should fail
			sidebar: [
				{ slug: 'index', label: 'Home' },
				{ slug: 'guide', label: 'Guide' },
			],
		}),
	],
});
