import fs from "node:fs/promises"
import path from "node:path"

// Preview the real homepage checkout on the same origin as the game. Only
// serve homepage assets named in its HTML, never the workspace as a file tree.
export function localHomepageDevPlugin() {
	return {
		name: "mao-local-homepage", apply: "serve",
		configureServer(server) {
			const directory = path.resolve(server.config.root, "../../../../work/mao-homepage-release/public")
			server.middlewares.use(async (req, res, next) => {
				const pathname = new URL(req.url || "/", "http://localhost").pathname
				if (!["GET", "HEAD"].includes(req.method) || pathname.startsWith(server.config.base)) return next()
				try {
					const html = await fs.readFile(path.join(directory, "index.html"), "utf8")
					const types = {".png":"image/png",".webp":"image/webp",".css":"text/css",".js":"text/javascript"}
					const assets = new Set([...html.matchAll(/(?:src|href)="\/?([\w.-]+\.(?:png|webp|css|js))(?:\?[^"]*)?"/g)].map(m => "/" + m[1]))
					if (pathname === "/" || pathname === "/index.html") {
						res.setHeader("Content-Type","text/html; charset=utf-8")
						res.setHeader("Cache-Control","no-store")
						return res.end(req.method === "HEAD" ? undefined : html)
					}
					if (assets.has(pathname)) {
						const bytes = await fs.readFile(path.join(directory,pathname.slice(1)))
						res.setHeader("Content-Type",types[path.extname(pathname)])
						return res.end(req.method === "HEAD" ? undefined : bytes)
					}
					// Other catalog titles are not hosted by this local preview.
					if (/^\/[a-z0-9-]+\/$/.test(pathname) && html.includes('href="' + pathname + '"')) {
						res.writeHead(302, {Location: "https://mao-tls.github.io" + pathname})
						return res.end()
					}
					next()
				} catch (error) {next(error)}
			})
		},
	}
}
