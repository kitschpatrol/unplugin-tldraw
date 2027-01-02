import type { TldrawToImageOptions } from '@kitschpatrol/tldraw-cli'
import fs from 'node:fs/promises'
import path from 'node:path'

/**
 * Stands in for `tldrawToImage`, which launches a headless browser. The image
 * records the theme so that tests can tell conversions apart.
 */
export async function tldrawToImage(
	tldrPath: string,
	options: TldrawToImageOptions,
): Promise<string[]> {
	if (typeof options.output !== 'string') {
		throw new TypeError('Expected the plugin to set an output directory')
	}

	const outputPath = path.join(options.output, `${path.basename(tldrPath, '.tldr')}.svg`)
	const theme = options.dark === true ? 'dark' : 'light'
	await fs.writeFile(
		outputPath,
		`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="10" viewBox="0 0 20 10"><title>${theme}</title></svg>`,
	)
	return [outputPath]
}
