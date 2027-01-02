import type { Compiler as RspackCompiler } from '@rspack/core'
import type { Plugin as RollupPlugin } from 'rollup'
import type { Compiler as WebpackCompiler } from 'webpack'
import { build as farmBuild } from '@farmfe/core'
import { createRsbuild } from '@rsbuild/core'
import { rspack } from '@rspack/core'
import { build as esbuildBuild } from 'esbuild'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { rolldown } from 'rolldown'
import { rollup } from 'rollup'
import { build as viteBuild } from 'vite'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import webpack from 'webpack'
import bunPlugin from '../src/bun.ts'
import esbuildPlugin from '../src/esbuild.ts'
import farmPlugin from '../src/farm.ts'
import rolldownPlugin from '../src/rolldown.ts'
import rollupPlugin from '../src/rollup.ts'
import rsbuildPlugin from '../src/rsbuild.ts'
import rspackPlugin from '../src/rspack.ts'
import vitePlugin from '../src/vite.ts'
import webpackPlugin from '../src/webpack.ts'

vi.mock('@kitschpatrol/tldraw-cli', async () => import('./mock-tldraw-cli.ts'))

type Build = (outputDirectory: string, cacheDirectory: string) => Promise<void>

const fixturePath = path.resolve(import.meta.dirname, 'fixtures/basic.js')
const IMAGE_FILENAME_REGEX = /^test-sketch-[a-f\d]{8}.*\.svg$/v
const SVG_RULE = { test: /\.svg$/v, type: 'asset/resource' } as const

// Rollup and Rolldown need a plugin to import images
const emitSvgPlugin = {
	async load(id) {
		if (!id.endsWith('.svg')) {
			return
		}

		// eslint-disable-next-line unicorn/no-this-outside-of-class -- Rollup binds hooks to the plugin context
		const reference = this.emitFile({
			name: path.basename(id),
			source: await fs.readFile(id),
			type: 'asset',
		})
		return `export default import.meta.ROLLUP_FILE_URL_${reference}`
	},
	name: 'emit-svg',
} satisfies RollupPlugin

async function compile(compiler: RspackCompiler | WebpackCompiler): Promise<void> {
	await new Promise<void>((resolve, reject) => {
		compiler.run((error, stats) => {
			compiler.close(() => {
				if (error) {
					reject(error)
				} else if (stats?.hasErrors() === true) {
					reject(new Error(stats.toString('errors-only')))
				} else {
					resolve()
				}
			})
		})
	})
}

const builds: Record<string, Build> = {
	async esbuild(outputDirectory, cacheDirectory) {
		await esbuildBuild({
			bundle: true,
			entryPoints: [fixturePath],
			logLevel: 'silent',
			outdir: outputDirectory,
			plugins: [esbuildPlugin({ cacheDirectory })],
		})
	},
	async farm(outputDirectory, cacheDirectory) {
		await farmBuild({
			compilation: {
				input: { index: fixturePath },
				output: { path: outputDirectory },
				persistentCache: false,
				progress: false,
			},
			plugins: [farmPlugin({ cacheDirectory })],
			root: import.meta.dirname,
		})
	},
	async rolldown(outputDirectory, cacheDirectory) {
		const bundle = await rolldown({
			input: fixturePath,
			plugins: [rolldownPlugin({ cacheDirectory }), emitSvgPlugin],
		})
		await bundle.write({ dir: outputDirectory })
		await bundle.close()
	},
	async rollup(outputDirectory, cacheDirectory) {
		const bundle = await rollup({
			input: fixturePath,
			plugins: [rollupPlugin({ cacheDirectory }), emitSvgPlugin],
		})
		await bundle.write({ dir: outputDirectory })
		await bundle.close()
	},
	async rsbuild(outputDirectory, cacheDirectory) {
		const builder = await createRsbuild({
			config: {
				logLevel: 'error',
				output: { dataUriLimit: 0, distPath: { root: outputDirectory } },
				plugins: [rsbuildPlugin({ cacheDirectory })],
				source: { entry: { index: fixturePath } },
			},
			cwd: import.meta.dirname,
		})
		const { close } = await builder.build()
		await close()
	},
	async rspack(outputDirectory, cacheDirectory) {
		await compile(
			rspack({
				entry: fixturePath,
				mode: 'production',
				module: { rules: [SVG_RULE] },
				output: { assetModuleFilename: '[name][ext]', path: outputDirectory },
				plugins: [rspackPlugin({ cacheDirectory })],
			}),
		)
	},
	async vite(outputDirectory, cacheDirectory) {
		await viteBuild({
			build: {
				assetsInlineLimit: 0,
				outDir: outputDirectory,
				rolldownOptions: { input: fixturePath },
			},
			configFile: false,
			logLevel: 'error',
			plugins: [vitePlugin({ cacheDirectory })],
			root: import.meta.dirname,
		})
	},
	async webpack(outputDirectory, cacheDirectory) {
		await compile(
			webpack({
				entry: fixturePath,
				mode: 'production',
				module: { rules: [SVG_RULE] },
				output: { assetModuleFilename: '[name][ext]', path: outputDirectory },
				plugins: [webpackPlugin({ cacheDirectory })],
			}),
		)
	},
}

describe('bundlers', () => {
	let temporaryDirectory = ''

	beforeEach(async () => {
		// Bundlers compare real paths, and the macOS temp directory is a symlink
		temporaryDirectory = await fs.mkdtemp(
			path.join(await fs.realpath(os.tmpdir()), 'unplugin-tldraw-bundlers-'),
		)
	})

	afterEach(async () => {
		await fs.rm(temporaryDirectory, { force: true, recursive: true })
	})

	it.for(Object.entries(builds))(
		'%s resolves .tldr imports to generated images',
		{ timeout: 60_000 },
		async ([, build]) => {
			const outputDirectory = path.join(temporaryDirectory, 'dist')
			await build(outputDirectory, path.join(temporaryDirectory, 'cache'))

			const files = await fs.readdir(outputDirectory, { recursive: true })
			const images = files.filter((file) => IMAGE_FILENAME_REGEX.test(path.basename(file)))
			const contents = await Promise.all(
				images.map(async (image) => fs.readFile(path.join(outputDirectory, image), 'utf8')),
			)

			expect(contents).toHaveLength(2)
			expect(contents).toContainEqual(expect.stringContaining('<title>light</title>'))
			expect(contents).toContainEqual(expect.stringContaining('<title>dark</title>'))
		},
	)

	it('esbuild uses the loader configured for the image format', async () => {
		const result = await esbuildBuild({
			bundle: true,
			entryPoints: [fixturePath],
			loader: { '.svg': 'dataurl' },
			logLevel: 'silent',
			outdir: path.join(temporaryDirectory, 'dist'),
			plugins: [esbuildPlugin({ cacheDirectory: path.join(temporaryDirectory, 'cache') })],
			write: false,
		})

		expect(result.outputFiles).toHaveLength(1)
		expect(result.outputFiles[0]?.text).toContain('data:image/svg+xml')
	})

	it('bun returns a plugin with a setup function', () => {
		// Bun's bundler only runs in Bun, so check the shape that `Bun.build` requires
		vi.stubGlobal('Bun', { semver: { satisfies: () => true }, version: '1.2.22' })
		try {
			expect(bunPlugin()).toStrictEqual({
				name: 'unplugin-tldraw',
				// eslint-disable-next-line ts/no-unsafe-assignment -- Asymmetric matchers are typed as any
				setup: expect.any(Function),
			})
		} finally {
			vi.unstubAllGlobals()
		}
	})
})
