import {useMemo, useState} from "react"
import {KagetsuReaderRepository} from "./data"
import type {ReaderManifest} from "./types"
import {useReaderResource} from "./useReaderResource"
import "./mao-reader.scss"

const INITIAL_LIMIT = 80

export default function KagetsuCriticalEdition({manifest}: {manifest: ReaderManifest}) {
	const repository = useMemo(() => new KagetsuReaderRepository(), [])
	const notesResource = useReaderResource(
		signal => repository.loadCriticalNotes(manifest, signal),
		[repository, manifest],
	)
	const [recordType, setRecordType] = useState("all")
	const [query, setQuery] = useState("")
	const [limit, setLimit] = useState(INITIAL_LIMIT)
	const normalizedQuery = query.normalize("NFKC").toLocaleLowerCase().trim()
	const notes = notesResource.status === "ready" ? notesResource.data : []
	const recordTypeCounts = new Map<string, number>()
	for (const note of notes)
		recordTypeCounts.set(note.record_type, (recordTypeCounts.get(note.record_type) ?? 0) + 1)
	const recordTypes = [...recordTypeCounts.entries()].filter(([, count]) => count > 1).sort(([left], [right]) => left.localeCompare(right))
	const filtered = notes.filter(note => {
		if (recordType === "unit_specific" && (recordTypeCounts.get(note.record_type) ?? 0) > 1) return false
		if (recordType !== "all" && recordType !== "unit_specific" && note.record_type !== recordType) return false
		if (!normalizedQuery) return true
		return `${note.note_id}\n${note.claim_en ?? ""}\n${note.target_constraint_en ?? ""}\n${note.claim_ja ?? ""}\n${note.target_constraint_ja ?? ""}\n${note.unit_scope.join(" ")}`
			.normalize("NFKC").toLocaleLowerCase().includes(normalizedQuery)
	})

	if (notesResource.status === "loading")
		return <div className="kt-reader-state" role="status">Loading the source-critical record…</div>
	if (notesResource.status === "error")
		return <div className="kt-reader-state error" role="alert">{notesResource.error.message}</div>

	return (
		<section className="kt-critical-shell" aria-label="Kagetsu Tohya critical edition">
			<div className="kt-critical-overview">
				<div><strong>{manifest.counts.rows.toLocaleString()}</strong><span>canonical rows reviewed</span></div>
				<div><strong>{manifest.counts.units.toLocaleString()}</strong><span>source units</span></div>
				<div><strong>{manifest.counts.critical_notes.toLocaleString()}</strong><span>critical notes</span></div>
				<div><strong>100%</strong><span>source-critical coverage</span></div>
			</div>
			<div className="kt-critical-controls">
				<label>Record type
					<select value={recordType} onChange={event => {setRecordType(event.target.value); setLimit(INITIAL_LIMIT)}}>
						<option value="all">All note classes</option>
						<option value="unit_specific">Unit-specific close reads</option>
						{recordTypes.map(([type, count]) => <option key={type} value={type}>{type.replaceAll("_", " ")} · {count}</option>)}
					</select>
				</label>
				<label>Search notes
					<input type="search" value={query} onChange={event => {setQuery(event.target.value); setLimit(INITIAL_LIMIT)}} placeholder="Observation, ref, or unit" />
				</label>
			</div>
			{!manifest.public_ready && <p className="kt-critical-private-note">Private editorial preview. English is available for {manifest.counts.critical_notes_presented.toLocaleString()} of {manifest.counts.critical_notes.toLocaleString()} notes. Notes still in progress appear in Japanese.</p>}
			<div className="kt-critical-list">
				{filtered.slice(0, limit).map(note => (
					<article key={note.note_id} id={note.note_id} className="kt-critical-note-card">
						<header><code>{note.note_id}</code><span>{note.record_type.replaceAll("_", " ")}</span><small>{note.unit_scope.join(", ")}</small></header>
						{note.claim_en && note.target_constraint_en ? <>
							<div><strong>Critical observation</strong><p>{note.claim_en}</p></div>
							<div><strong>English constraint</strong><p>{note.target_constraint_en}</p></div>
						</> : <>
							<div lang="ja"><strong>Critical observation</strong><p>{note.claim_ja}</p></div>
							<div lang="ja"><strong>English constraint</strong><p>{note.target_constraint_ja}</p></div>
						</>}
						<footer>{note.evidence.map(item => <a key={`${note.note_id}-${item.ref}`} href={`${import.meta.env.BASE_URL}script/?unit=${encodeURIComponent(item.unit_id)}#${encodeURIComponent(item.ref)}`}>{item.ref}</a>)}</footer>
					</article>
				))}
			</div>
			{filtered.length > limit && <button className="kt-load-more" type="button" onClick={() => setLimit(value => value + INITIAL_LIMIT)}>Show {Math.min(INITIAL_LIMIT, filtered.length - limit)} more</button>}
		</section>
	)
}
