/**
 * This entry file is for esbuild plugin.
 *
 * @module
 */

import { unplugin } from './index.ts'

// @case-police-ignore esbuild

/**
 * Esbuild plugin
 *
 * @example
 * 	;```ts
 * 	import { build } from 'esbuild'
 * 	import tldraw from '@kitschpatrol/unplugin-tldraw/esbuild'
 *
 * 	build({ plugins: [tldraw()] })
 * 	```
 */
const { esbuild } = unplugin
export default esbuild
export { esbuild as 'module.exports' }
