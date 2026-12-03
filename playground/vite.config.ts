import { defineConfig } from 'vite'
import Inspect from 'vite-plugin-inspect'
import Mkcert from 'vite-plugin-mkcert'
import Tldraw from '../src/vite'

export default defineConfig({
	plugins: [
		Mkcert(),
		Inspect(),
		Tldraw({
			verbose: true,
		}),
	],
	server: {
		open: true,
		ws: {
			host: 'localhost',
			protocol: 'wss',
		},
	},
})
