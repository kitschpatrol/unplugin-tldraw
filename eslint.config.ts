import { eslintConfig } from '@kitschpatrol/eslint-config'

export default eslintConfig(
	{
		// Type-aware rules can't parse Astro code blocks in Markdown
		ignores: ['readme.md/*.astro', 'test/fixtures/**'],
		ts: {
			overrides: {
				// Vite's native config loader and Node.js can't load extensionless relative imports
				'import/extensions': [
					'error',
					'always',
					{
						checkTypeImports: true,
						fix: true,
						// Skip packages and virtual modules
						pathGroupOverrides: [{ action: 'ignore', pattern: '[!.]*/**' }],
					},
				],
			},
		},
		type: 'lib',
	},
	{
		files: ['playground/package.json'],
		rules: {
			'json-package/require-author': 'off',
			'json-package/require-keywords': 'off',
			'json-package/require-version': 'off',
		},
	},
	{
		files: ['readme.md/*.{js,ts}'],
		rules: {
			// Example sketches and the superseded package don't exist in this repository
			'import/no-unresolved': [
				'error',
				{ ignore: [String.raw`\.tldr`, '^@kitschpatrol/vite-plugin-tldraw$'] },
			],
			'ts/triple-slash-reference': 'off',
		},
	},
)
