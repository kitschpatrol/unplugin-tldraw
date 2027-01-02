/**
 * This entry file is for Astro integration.
 *
 * Astro is not an official unplugin target, so there is no `unplugin.astro`.
 * Astro builds with Vite, and this integration registers the Vite plugin.
 *
 * The package omits the `astro-integration` keyword because `astro add` imports
 * integrations from the package root, not from `/astro`.
 *
 * @module
 */

import type { AstroIntegration } from 'astro'
import type { Options } from './core/options.ts'
import { unplugin } from './index.ts'

/**
 * Astro integration
 *
 * Astro loads the generated images itself, so importing a `.tldr` file returns
 * an Astro image (`{ src, width, height, format }`) instead of a path string.
 *
 * @example
 * 	;```ts
 * 	// astro.config.ts
 * 	import { defineConfig } from 'astro/config'
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/astro'
 *
 * 	export default defineConfig({
 * 	  integrations: [tldraw()],
 * 	})
 * 	```
 */
export default function astro(options?: Options): AstroIntegration {
	return {
		hooks: {
			'astro:config:setup'({ updateConfig }) {
				updateConfig({ vite: { plugins: [unplugin.vite(options)] } })
			},
		},
		name: '@kitschpatrol/unplugin-tldraw',
	}
}

export { astro as 'module.exports' }
