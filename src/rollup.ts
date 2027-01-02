/**
 * This entry file is for Rollup plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

/**
 * Rollup plugin
 *
 * @example
 * 	;```ts
 * 	// rollup.config.js
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/rollup'
 *
 * 	export default {
 * 	  plugins: [tldraw()],
 * 	}
 * 	```
 */
const { rollup } = unplugin
export default rollup
export { rollup as 'module.exports' }
