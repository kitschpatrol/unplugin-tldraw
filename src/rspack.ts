/**
 * This entry file is for Rspack plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

/**
 * Rspack plugin
 *
 * @example
 * 	;```js
 * 	// rspack.config.js
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/rspack'
 *
 * 	export default {
 * 	  plugins: [tldraw()],
 * 	}
 * 	```
 */
const { rspack } = unplugin
export default rspack
export { rspack as 'module.exports' }
