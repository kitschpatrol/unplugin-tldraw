/**
 * This entry file is for Rolldown plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

/**
 * Rolldown plugin
 *
 * @example
 * 	;```ts
 * 	// rolldown.config.js
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/rolldown'
 *
 * 	export default {
 * 	  plugins: [tldraw()],
 * 	}
 * 	```
 */
const { rolldown } = unplugin
export default rolldown
export { rolldown as 'module.exports' }
