/**
 * This entry file is for Rsbuild plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

/**
 * Rsbuild plugin
 *
 * @example
 * 	;```ts
 * 	// rsbuild.config.ts
 * 	import { defineConfig } from '@rsbuild/core'
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/rsbuild'
 *
 * 	export default defineConfig({
 * 	  plugins: [tldraw()],
 * 	})
 * 	```
 */
const { rsbuild } = unplugin
export default rsbuild
export { rsbuild as 'module.exports' }
