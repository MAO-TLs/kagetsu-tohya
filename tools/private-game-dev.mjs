import {execFile} from "node:child_process"
import {promisify} from "node:util"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"

const run = promisify(execFile)
const languageIndex = {
  "en-mao": {locale: "en-US", "display-name": "English (MAO-TLs)", authors: "MAO-TLs", dir: "./en-mao", "last-update": "2026-12-11"},
  jp: {locale: "ja-JP", "display-name": "日本語", dir: "./jp", "last-update": "2026-12-05"},
}

// Use the current source-bound projection and the same converter/verification
// as the runtime cue audit. Do not install the resulting scripts in public/.
export function privateGameDevPlugin({projectionManifestPath} = {}) {
  let config
  return {
    name: "mao-private-game-dev",
    apply: "serve",
    configResolved(value) { config = value },
    async configureServer(server) {
      const manuscriptPath = projectionManifestPath ??
        path.resolve(config.root, "../../runs/projection_v1/artifacts/projection-manifest.json")
      const currentManuscript = async () => {
        const manifest = JSON.parse(await fs.readFile(manuscriptPath, "utf8"))
        const fingerprint = manifest.bindings?.projection_map_sha256
        if (!fingerprint) throw Error("Local game is missing its manuscript fingerprint")
        return fingerprint
      }
      const manuscriptAtStart = await currentManuscript()
      const stage = await fs.mkdtemp(path.join(os.tmpdir(), "kt-local-play-"))
      const clean = () => fs.rm(stage, {recursive: true, force: true})
      server.httpServer?.once("close", () => { clean().catch(e => config.logger.warn(e.message)) })
      const {stdout} = await run(process.execPath, ["tools/mao-source/verify-runtime-cues.mjs", stage], {cwd: config.root})
        .catch(async e => { await clean(); throw e })
      const {english_output: english, scenes, projection_map_sha256: fingerprint} = JSON.parse(stdout)
      if (scenes !== 256 || fingerprint !== manuscriptAtStart) {
        await clean()
        throw Error("Kagetsu Tohya game build changed during preview startup; restart the preview")
      }
      const build = path.resolve(english, "../..")
      const roots = {"en-mao": english, jp: path.join(build, "jp/jp")}
      const prefix = config.base + "static/"
      server.middlewares.use(async (req, res, next) => {
        const pathname = new URL(req.url, "http://localhost").pathname
        if (!pathname.startsWith(prefix)) return next()
        const name = pathname.slice(prefix.length)
        if (name.startsWith("mao-reader/")) return next()
        const finish = (status, body, mime) => {
          res.writeHead(status, {"Cache-Control": "no-store", "Content-Type": mime, "X-MAO-Private-Staging": "true", "X-MAO-Manuscript": fingerprint})
          res.end(req.method === "HEAD" ? undefined : body)
        }
        if (!["GET", "HEAD"].includes(req.method)) return finish(405, "", "text/plain")
        try {
          if (await currentManuscript() !== fingerprint)
            return finish(503, "The translation changed. Restart the local game preview to load the latest draft.", "text/plain; charset=utf-8")
        } catch (e) { return next(e) }
        if (name === "languages.json") return finish(200, JSON.stringify(languageIndex), "application/json; charset=utf-8")
        const match = /^(en-mao|jp)\/(lang\.json|game\.json|scenes\/(?:s\d{3}a?|quiz[123])\.txt)$/u.exec(name)
        if (!match && name !== "logic.txt") return finish(404, "Not a game asset", "text/plain")
        const file = match ? path.join(roots[match[1]], match[2]) : path.join(build, "en/logic.txt")
        try {
          const body = await fs.readFile(file)
          finish(200, body, (name.endsWith(".json") ? "application/json" : "text/plain") + "; charset=utf-8")
        } catch (e) {
          if (e.code === "ENOENT") return finish(404, "Game asset not found", "text/plain")
          next(e)
        }
      })
    },
  }
}
