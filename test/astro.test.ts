import { build } from 'astro'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import tldraw from '../src/astro.ts'

vi.mock('@kitschpatrol/tldraw-cli', async () => import('./mock-tldraw-cli.ts'))

const fixtureDirectory = path.resolve(import.meta.dirname, 'fixtures/astro')
const sketchPath = path.resolve(import.meta.dirname, 'assets/test-sketch.tldr')
const IMAGE_URL_REGEX = /^\/_astro\/test-sketch-[a-f\d]{8}\..+\.svg$/v

describe('astro', () => {
	let siteDirectory = ''

	beforeEach(async () => {
		// Astro writes generated files into the site root, so build a copy. Vite
		// needs the real path, and the macOS temp directory is a symlink.
		const temporaryDirectory = await fs.realpath(os.tmpdir())
		siteDirectory = await fs.mkdtemp(path.join(temporaryDirectory, 'unplugin-tldraw-astro-'))
		await fs.cp(fixtureDirectory, siteDirectory, { recursive: true })
		await fs.copyFile(sketchPath, path.join(siteDirectory, 'src/test-sketch.tldr'))

		// The components that Astro generates from SVG files import from `astro`
		await fs.mkdir(path.join(siteDirectory, 'node_modules'))
		await fs.symlink(
			path.resolve(import.meta.dirname, '../node_modules/astro'),
			path.join(siteDirectory, 'node_modules/astro'),
			'junction',
		)
	})

	afterEach(async () => {
		await fs.rm(siteDirectory, { force: true, recursive: true })
	})

	it('imports .tldr files as Astro images', { timeout: 60_000 }, async () => {
		await build({
			configFile: false,
			integrations: [tldraw({ cacheDirectory: path.join(siteDirectory, 'cache') })],
			logLevel: 'silent',
			root: siteDirectory,
		})

		const outputDirectory = path.join(siteDirectory, 'dist')
		const image = JSON.parse(
			await fs.readFile(path.join(outputDirectory, 'sketch.json'), 'utf8'),
		) as Record<string, unknown>

		expect(image).toStrictEqual({
			format: 'svg',
			height: 10,
			// eslint-disable-next-line ts/no-unsafe-assignment -- Asymmetric matchers are typed as any
			src: expect.stringMatching(IMAGE_URL_REGEX),
			width: 20,
		})
		await expect(
			fs.readFile(path.join(outputDirectory, String(image.src)), 'utf8'),
		).resolves.toContain('<title>light</title>')
	})
})
