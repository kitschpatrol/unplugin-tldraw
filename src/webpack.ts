/**
 * This entry file is for webpack plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

// @case-police-ignore webpack

/**
 * Webpack plugin
 *
 * @example
 * 	;```js
 * 	// webpack.config.js
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/webpack'
 *
 * 	export default {
 * 	  plugins: [tldraw()],
 * 	}
 * 	```
 */
const { webpack } = unplugin
export default webpack
export { webpack as 'module.exports' }
