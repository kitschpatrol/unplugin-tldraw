/**
 * This entry file is for Bun plugin.
 *
 * @module
 */

import type { UnpluginInstance } from 'unplugin'
import type { Options } from './core/options.ts'
import { unplugin } from './index.ts'

/**
 * Bun plugin
 *
 * @example
 * 	;```ts
 * 	// build.ts
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/bun'
 *
 * 	Bun.build({ plugins: [tldraw()] })
 * 	```
 */
// eslint-disable-next-line prefer-destructuring -- The inferred type isn't importable from the declaration file
const bun: UnpluginInstance<Options | undefined, false>['bun'] = unplugin.bun
export default bun
export { bun as 'module.exports' }
