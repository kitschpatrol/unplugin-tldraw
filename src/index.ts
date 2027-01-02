import type { UnpluginFactory, UnpluginInstance } from 'unplugin'
import fs from 'node:fs/promises'
import path from 'node:path'
import { createUnplugin } from 'unplugin'
import type { Options } from './core/options.ts'
import { parseImportOverrides } from './core/options.ts'
import { TldrawExport } from './core/tldraw.ts'

export type { Options, TldrawImageOptions } from './core/options.ts'

const PLUGIN_NAME = 'unplugin-tldraw'
// eslint-disable-next-line require-unicode-regexp -- esbuild filters are Go regular expressions, which have no `v` flag
const ESBUILD_FILTER = /.*/

export const unpluginFactory: UnpluginFactory<Options | undefined, false> = (options) => {
	const tldrawExport = new TldrawExport(options)

	return {
		async buildEnd() {
			await tldrawExport.savePersistentCache()
		},
		async buildStart() {
			await tldrawExport.initialize()
		},
		enforce: 'pre',
		esbuild: {
			setup(build) {
				// Unplugin moves resolved paths out of esbuild's `file` namespace and into
				// one named after the plugin, where esbuild can't load them by itself.
				build.onLoad(
					{ filter: ESBUILD_FILTER, namespace: PLUGIN_NAME },
					async ({ path: imagePath }) => ({
						contents: await fs.readFile(imagePath),
						loader: build.initialOptions.loader?.[path.extname(imagePath)] ?? 'file',
					}),
				)
			},
		},
		name: PLUGIN_NAME,
		resolveId: {
			filter: {
				id: tldrawExport.identifierPattern,
			},
			async handler(id, importer) {
				const queryIndex = id.indexOf('?')
				const cleanId = queryIndex === -1 ? id : id.slice(0, queryIndex)
				const queryString = queryIndex === -1 ? '' : id.slice(queryIndex + 1)

				// Resolve relative paths against the importer's directory
				const resolvedPath =
					importer !== undefined &&
					importer !== '' &&
					(cleanId.startsWith('./') || cleanId.startsWith('../'))
						? path.resolve(path.dirname(importer), cleanId)
						: cleanId

				const overrides = queryString === '' ? undefined : parseImportOverrides(queryString)
				return tldrawExport.convert(resolvedPath, overrides)
			},
		},
		async writeBundle() {
			await tldrawExport.pruneCache()
		},
	}
}

/**
 * Resolves `.tldr` imports to generated SVG or PNG files. Each bundler's plugin
 * is a property, e.g. `unplugin.vite`.
 */
export const unplugin: UnpluginInstance<Options | undefined, false> =
	/* #__PURE__ */ createUnplugin(unpluginFactory)

/** @alias unplugin */
export default unplugin
