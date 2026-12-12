import fs from "node:fs/promises"
import path from "node:path"
import {readerDisplayText} from "../src/features/mao-reader/display-text.ts"

const READER_PREFIX = "/kagetsu-tohya/static/mao-reader/"
const readManifest = async root => JSON.parse(await fs.readFile(path.join(root,"manifest.json"),"utf8"))
function visibleRow(row) {
	const {ordinal, ref, kind, japanese, mao_english, english_status, unit_id} = row
	return {ordinal, ref, kind, japanese:readerDisplayText(japanese,kind), mao_english:mao_english == null ? null : readerDisplayText(mao_english,kind), english_status, unit_id}
}
export async function loadReaderPreview(root, m = undefined) {
	m ??= await readManifest(root)
	if (m.counts.pending !== 0 || m.counts.bound !== m.counts.rows || !m.counts.rows)
		throw new Error("Local preview requires a completely bound manuscript")
	const units = m.artifacts.units.map(({sha256, byte_count, ...unit}) => unit)
	// Only an explicit ID shared with an authored, bound port-metadata title
	// can name a scenario. Never infer titles by sequence or comparator text.
	const summaries = new Map(units.map(unit => [unit.unit_id, unit]))
	for (const unit of units.filter(unit => unit.kind === "port_metadata")) {
		const match = /^port_metadata:kt:port:meta:\/scenario\/scenes\/(s\d+)$/.exec(unit.unit_id)
		const scene = match && summaries.get("script:" + match[1])
		if (!scene) continue
		const data = JSON.parse(await fs.readFile(path.join(root,unit.path),"utf8"))
		const row = data.rows?.[0]
		if (data.unit_id === unit.unit_id && row?.english_status === "bound" && row.ref === unit.unit_id.slice("port_metadata:".length) && row.mao_english)
			scene.display_label = match[1] + " — " + row.mao_english
	}
	const routes = new Set(units.map(u => u.path))
	const manifest = {schema:m.schema, work:m.work, package_status:"private_staging", public_ready:false,
		counts:{rows:m.counts.rows,bound:m.counts.bound,pending:0,units:units.length}, by_kind:m.by_kind,
		artifacts:{units,search_index:{path:"search-index.json"}}}
	let cachedIndex
	return async rel => {
		if (rel === "manifest.json") return manifest
		if (rel === "search-index.json") {
			if (!cachedIndex) {
				const s=JSON.parse(await fs.readFile(path.join(root,rel),"utf8"))
				cachedIndex = {schema:s.schema, count:s.entries.length, entries:s.entries.map(visibleRow)}
			}
			return cachedIndex
		}
		if (!routes.has(rel) || !/^units\/[a-z\d_.-]+\.json$/iu.test(rel)) return null
		const {schema,id,unit_id,label,display_label,kind,order,line_count,bound_count,pending_count,rows} = JSON.parse(await fs.readFile(path.join(root,rel),"utf8"))
		return {schema,id,unit_id,label,display_label,kind,order,line_count,bound_count,pending_count,rows:rows.map(visibleRow)}
	}
}

// A long-lived dev server can outlive several editorial checkpoints. Key the
// search cache and unit metadata to the reader build, not to the server.
export function createReaderPreviewLoader(root) {
	let current
	return async rel => {
		const manifest = await readManifest(root)
		const fingerprint = manifest.inputs?.projection_map_sha256
		if (!fingerprint) throw new Error("Local reader is missing its manuscript fingerprint")
		if (current?.fingerprint !== fingerprint) {
			const entry = {fingerprint, promise: loadReaderPreview(root, manifest)}
			current = entry
			entry.promise.catch(() => { if (current === entry) current = undefined })
		}
		const lookup = await current.promise
		return {payload: await lookup(rel), fingerprint}
	}
}

export function privateReaderDevPlugin() {
	let getPreview
	return {
		name: "mao-private-reader-dev",
		apply: "serve",
		configResolved(config) {
			getPreview = createReaderPreviewLoader(path.resolve(config.root, "../../runs/reader_package_v1/artifacts"))
		},
		configureServer(server) {
			server.middlewares.use(async (request, response, next) => {
				if (!request.url || !["GET", "HEAD"].includes(request.method ?? "")) return next()
				const url = new URL(request.url,"http://localhost")
				if (!url.pathname.startsWith(READER_PREFIX)) return next()
				try {
					const rel = url.pathname.slice(READER_PREFIX.length)
					const {payload, fingerprint} = await getPreview(rel)
					if (!payload) {response.statusCode=404;response.end("Reader resource not found");return}
					response.setHeader("Content-Type","application/json; charset=utf-8")
					response.setHeader("Cache-Control","no-store")
					response.setHeader("X-MAO-Private-Staging","true")
					response.setHeader("X-MAO-Manuscript",fingerprint)
					response.end(request.method === "HEAD" ? undefined : JSON.stringify(payload))
				} catch (error) {next(error)}
			})
		},
	}
}
