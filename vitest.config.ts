import { defineConfig } from 'vitest/config'

export default defineConfig({
	test: {
		// These run in a browser, see vitest.browser.config.ts
		exclude: ['test/dynamic.test.ts', 'test/import.test.ts'],
		include: ['test/*.test.ts'],
	},
})
