import fs from "node:fs/promises"
import path from "node:path"
import crypto from "node:crypto"

const MEDIA_DIRECTORIES = new Set([
	"CD_original",
	"CD_tsukibako",
	"images",
	"images_thumb",
	"wave",
])
const PRIVATE_DIRECTORY_NAMES = new Set([
	"assemblies",
	"authority",
	"canonical_ledgers",
	"inputs",
	"ledgers",
	"private_closure",
	"research_closure",
	"source_indexes",
])

function pathParts(relativePath) {
	return relativePath.split("/").filter(Boolean)
}

export function isExcludedPublicPath(relativePath) {
	const parts = pathParts(relativePath)
	if (parts.length === 0) return false
	if (parts[0] === "res") return true
	if (parts[0] !== "static") return false
	if (parts.length === 1) return false
	if (parts[1] === "languages.json") return true
	if (parts[1] === "logic.txt") return false
	if (parts[1] === "mao-reader") return false
	if (parts[1] !== "en-mao") return true
	if (parts.length >= 3 && MEDIA_DIRECTORIES.has(parts[2])) return true
	if (parts[2] === "sources") return true
	const filename = parts.at(-1) ?? ""
	return (
		/^fullscript[^/]*\.txt$/iu.test(filename)
		|| filename === "projection-output-manifest.json"
		|| /\.(?:ks|nsa|ns2|xp3)$/iu.test(filename)
	)
}

export async function assertPublicReaderReady(source) {
	const readerRoot = path.join(source, "static/mao-reader")
	let manifestText
	try { manifestText = await fs.readFile(path.join(readerRoot, "manifest.json"), "utf8") }
	catch (error) {
		if (error?.code === "ENOENT") return false
		throw error
	}
	const manifest = JSON.parse(manifestText)
	const bilingualOnly = manifest.reader_mode === "bilingual_only"
	const units = manifest.artifacts?.units
	if (
		manifest.schema !== "mao-kagetsu-reader-manifest/1"
		|| manifest.public_ready !== true
		|| manifest.package_status !== "complete"
		|| manifest.counts?.rows !== 23087
		|| manifest.counts?.units !== 969
		|| units?.length !== manifest.counts?.units
		|| manifest.counts?.bound !== manifest.counts?.rows
		|| manifest.counts?.pending !== 0
		|| manifest.counts?.critical_notes_presented !== manifest.counts?.critical_notes
		|| !/^[0-9a-f]{64}$/u.test(manifest.inputs?.projection_map_sha256 ?? "")
		|| (bilingualOnly
			? manifest.counts?.critical_notes !== 0 || manifest.inputs?.critical_presentations_sha256 !== null
				|| Object.hasOwn(manifest.artifacts ?? {}, "critical_notes")
			: !/^[0-9a-f]{64}$/u.test(manifest.inputs?.critical_presentations_sha256 ?? ""))
	) throw Error("reader package under public/ is not complete and public-ready")

	const artifacts = [
		...(bilingualOnly ? [] : [manifest.artifacts?.critical_notes]),
		manifest.artifacts?.search_index,
		...units,
	]
	if (bilingualOnly) {
		const rootFiles = (await fs.readdir(readerRoot)).sort()
		if (rootFiles.join(",") !== "manifest.json,search-index.json,units")
			throw Error("bilingual reader contains unexpected artifacts")
		const paths = new Set(units.map(artifact => artifact.path))
		const files = await fs.readdir(path.join(readerRoot, "units"))
		if (paths.size !== units.length || files.length !== units.length || files.some(file => !paths.has(`units/${file}`)))
			throw Error("bilingual reader has a missing or unlisted unit")
	}
	const refs = new Set()
	for (const artifact of artifacts) {
		if (!artifact?.path || typeof artifact.sha256 !== "string")
			throw Error("reader package manifest has an incomplete artifact record")
		const file = path.resolve(readerRoot, artifact.path)
		if (!file.startsWith(`${path.resolve(readerRoot)}${path.sep}`))
			throw Error(`reader artifact escapes its publication root: ${artifact.path}`)
		const bytes = await fs.readFile(file)
		const digest = crypto.createHash("sha256").update(bytes).digest("hex")
		if (bytes.length !== artifact.byte_count || digest !== artifact.sha256)
			throw Error(`reader artifact binding failed: ${artifact.path}`)
		if (bilingualOnly) {
			const payload = JSON.parse(bytes)
			if (artifact === manifest.artifacts.search_index) {
				if (artifact.path !== "search-index.json" || payload.entries?.length !== manifest.counts.rows ||
					payload.entries.some(row => row.english_status !== "bound" || typeof row.mao_english !== "string" ||
						typeof row.japanese !== "string" || Object.hasOwn(row, "critical_note_ids")))
					throw Error("bilingual search index is incomplete")
			} else {
				if (payload.unit_id !== artifact.unit_id || payload.rows?.length !== artifact.line_count)
					throw Error(`bilingual reader unit is incomplete: ${artifact.path}`)
				for (const row of payload.rows) {
					if (typeof row.ref !== "string" || refs.has(row.ref) || row.english_status !== "bound" ||
						typeof row.japanese !== "string" || typeof row.mao_english !== "string" ||
						Object.hasOwn(row, "critical_note_ids"))
						throw Error(`invalid bilingual reader row: ${row.ref}`)
					refs.add(row.ref)
				}
			}
		}
	}
	if (bilingualOnly) {
		if (refs.size !== manifest.counts.rows) throw Error("bilingual reader row count does not match its manifest")
		return true
	}
	const criticalNotes = JSON.parse(await fs.readFile(
		path.join(readerRoot, manifest.artifacts.critical_notes.path),
		"utf8",
	))
	if (criticalNotes.notes?.length !== manifest.counts.critical_notes)
		throw Error("public critical-edition note count does not match its manifest")
	for (const note of criticalNotes.notes) {
		if (!note.claim_en?.trim() || !note.target_constraint_en?.trim())
			throw Error(`public critical-edition note is missing English: ${note.note_id}`)
		if (Object.hasOwn(note, "claim_ja") || Object.hasOwn(note, "target_constraint_ja"))
			throw Error(`private Japanese working note reached publication: ${note.note_id}`)
	}
	return true
}

export function isPrivateClosurePath(relativePath) {
	const parts = pathParts(relativePath)
	const filename = parts.at(-1) ?? ""
	return (
		parts.some(part => PRIVATE_DIRECTORY_NAMES.has(part))
		|| /\.jsonl$/iu.test(filename)
		|| /\.(?:parquet|sqlite3?)$/iu.test(filename)
		|| /(?:^|[_-])freeze(?:[_-]manifest)?\.json$/iu.test(filename)
		|| /(?:^|[_-])ledgers?(?:[_-].*)?\.json$/iu.test(filename)
	)
}

export async function copyPublishablePublicTree(source, destination, relativePath = "") {
	if (isExcludedPublicPath(relativePath)) return
	if (isPrivateClosurePath(relativePath))
		throw Error(`private translation closure under public/: ${relativePath}`)

	const stat = await fs.lstat(source)
	if (stat.isSymbolicLink())
		throw Error(`public asset symlinks are not allowed: ${relativePath}`)
	if (stat.isDirectory()) {
		await fs.mkdir(destination, {recursive: true})
		const entries = await fs.readdir(source, {withFileTypes: true})
		entries.sort((left, right) => left.name.localeCompare(right.name))
		for (const entry of entries) {
			const childRelative = relativePath
				? `${relativePath}/${entry.name}`
				: entry.name
			await copyPublishablePublicTree(
				path.join(source, entry.name),
				path.join(destination, entry.name),
				childRelative,
			)
		}
		return
	}
	if (!stat.isFile())
		throw Error(`unsupported public asset type: ${relativePath}`)
	await fs.mkdir(path.dirname(destination), {recursive: true})
	await fs.copyFile(source, destination)
}

export async function writePublishedLanguages(source, destination, lastUpdate) {
	const englishDirectory = path.join(source, "static/en-mao")
	const required = ["game.json", "lang.json", "preprocess.js", "scenes"]
	const present = await Promise.all(required.map(async entry => {
		try {
			await fs.access(path.join(englishDirectory, entry))
			return true
		} catch {
			return false
		}
	}))
	const languages = present.every(Boolean) ? {
		"en-mao": {
			locale: "en-US",
			"display-name": "🇺🇸 English (MAO-TLs)",
			authors: "MAO-TLs",
			dir: "./en-mao",
			"last-update": lastUpdate,
		},
	} : {}
	const output = path.join(destination, "static/languages.json")
	await fs.mkdir(path.dirname(output), {recursive: true})
	await fs.writeFile(output, `${JSON.stringify(languages, null, 2)}\n`)
	return languages
}
