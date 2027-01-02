/**
 * This entry file is for Farm plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

/**
 * Farm plugin
 *
 * @example
 * 	;```ts
 * 	// farm.config.js
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/farm'
 *
 * 	export default {
 * 	  plugins: [tldraw()],
 * 	}
 * 	```
 */
const { farm } = unplugin
export default farm
export { farm as 'module.exports' }
