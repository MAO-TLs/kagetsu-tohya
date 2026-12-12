import path from 'node:path';
import { defineConfig, loadEnv, type Plugin, type ResolvedConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copySpaDeepEntries } from './tools/spa-deep-entries.mjs';
import { privateReaderDevPlugin } from './tools/private-reader-dev.mjs';
import { localHomepageDevPlugin } from './tools/local-homepage-dev.mjs';
import { privateGameDevPlugin } from './tools/private-game-dev.mjs';
import { assertPublicReaderReady, copyPublishablePublicTree, writePublishedLanguages } from './tools/safe-public-assets.mjs';

const serverUrl = 'https://ktweb.holofield.fr'

function safePublicAssets(lastUpdate: string): Plugin {
	let resolvedConfig: ResolvedConfig
	return {
		name: 'mao-safe-public-assets',
		apply: 'build',
		configResolved(config) {
			resolvedConfig = config
		},
		async closeBundle() {
			const source = path.resolve(resolvedConfig.root, 'public')
			const destination = path.resolve(
				resolvedConfig.root,
				resolvedConfig.build.outDir,
			)
			await assertPublicReaderReady(source)
			await copyPublishablePublicTree(source, destination)
			await writePublishedLanguages(source, destination, lastUpdate)
			await copySpaDeepEntries(destination)
		},
	}
}

// List assets files to use from remote instead of fetching from local
const remotePaths: string[] = [
	'/res/flowchart-spritesheets',
	'^/static/[^/]+/CD_original',
	'^/static/[^/]+/CD_tsukibako',
	'^/static/[^/]+/images',
	'^/static/[^/]+/images_thumb',
	'^/static/[^/]+/scenes',
	'^/static/[^/]+/wave',
]
const proxyRules: Record<string, any> = {}
remotePaths.forEach((path) => {
	proxyRules[path] = {
		target: serverUrl,
		changeOrigin: true,
	}
})

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
	const env = loadEnv(mode, process.cwd(), '')
	const lastUpdate = env.VITE_RELEASE_DATE || '2026-11-23'
	return {
		base: '/kagetsu-tohya/',
		publicDir: command === 'serve' ? 'public' : false,
		plugins: [
			react(),
			localHomepageDevPlugin(),
			privateGameDevPlugin(),
			privateReaderDevPlugin(),
			safePublicAssets(lastUpdate),
		],
		resolve: {
			tsconfigPaths: true
		},
		build: {
			chunkSizeWarningLimit: 1000,
		},
		server: {
			proxy: mode === 'proxy' ? proxyRules : {},
			port: 5174
		}
	}
})
