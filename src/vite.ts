/**
 * This entry file is for Vite plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

/**
 * Vite plugin
 *
 * @example
 * 	;```ts
 * 	// vite.config.ts
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/vite'
 * 	import { defineConfig } from 'vite'
 *
 * 	export default defineConfig({
 * 	  plugins: [tldraw()],
 * 	})
 * 	```
 */
const { vite } = unplugin
export default vite
export { vite as 'module.exports' }
