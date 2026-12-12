import {Fragment, useDeferredValue, useEffect, useMemo, useRef, useState} from "react"
import {useLocation, useSearch} from "wouter"
import {SCREEN} from "app/utils/display"
import {KagetsuReaderRepository} from "./data"
import type {BrowseManifest, ReaderRow, ReaderSearchEntry} from "./types"
import {useReaderResource} from "./useReaderResource"
import {normalizeReaderSearch, readerMatchRanges} from "./reader-search.mjs"
import {compileSearch} from "./prepared-search.mjs"
import {readerDisplayText} from "./display-text"
import "./mao-reader.scss"
import "./mao-reader-template.css"

const BATCH = 100
const labels: Record<string, string> = {script_text:"Scenario", choice:"Choices", daily_message:"Daily messages", credit:"Credits", ui:"Interface", port_metadata:"Port metadata"}
type TextRow = Pick<ReaderRow, "ordinal" | "ref" | "kind" | "japanese" | "mao_english">

function prepare(row: TextRow, unitId: string) {
	const spaced = normalizeReaderSearch([row.ref, row.ordinal, unitId, labels[row.kind], readerDisplayText(row.japanese, row.kind), readerDisplayText(row.mao_english ?? "", row.kind)].join(" "))
	return {row, spaced, compact: spaced.replace(/\s/gu, "")}
}
function PassageText({text, query, kind}: {text: string; query: string; kind: string}) {
	const clean = readerDisplayText(text, kind)
	if (!query) return <>{clean}</>
	const ranges: Array<{start:number; end:number}> = readerMatchRanges(clean, query)
	let offset = 0
	return <>{ranges.map(({start, end}) => {
		const before = clean.slice(offset, start)
		offset = end
		return <Fragment key={start}>{before}<mark>{clean.slice(start,end)}</mark></Fragment>
	})}{clean.slice(offset)}</>
}
function Cells({row, query, result=false}: {row:TextRow; query:string; result?:boolean}) {
	return <>
		<div className="line-cell line-ja" aria-label={row.kind === "port_metadata" ? "Port source" : "Japanese"} lang={row.kind === "port_metadata" ? undefined : "ja"}>{!result && <div className="line-cell-heading"/>}<p><PassageText text={row.japanese} query={query} kind={row.kind}/></p></div>
		<div className="line-cell line-en" aria-label="MAO English" lang="en">{!result && <div className="line-cell-heading"/>}<p><PassageText text={row.mao_english ?? ""} query={query} kind={row.kind}/></p></div>
	</>
}
function getHash() {
	try {return decodeURIComponent(window.location.hash.slice(1))} catch {return ""}
}

export default function KagetsuScriptReader({manifest}: {manifest: BrowseManifest}) {
	const repository = useMemo(() => new KagetsuReaderRepository(), [])
	const [, navigate] = useLocation()
	const search = useSearch()
	const params = useMemo(() => new URLSearchParams(search), [search])
	const units = manifest.artifacts.units
	const byUnit = useMemo(() => new Map(units.map(unit => [unit.unit_id, unit])), [units])
	const selected = byUnit.get(params.get("unit") ?? "") ?? units.find(unit => unit.id === params.get("unit")) ?? units[0]
	const inSection = useMemo(() => units.filter(unit => unit.kind === selected.kind), [units, selected.kind])
	const selectedIndex = units.indexOf(selected)
	const all = params.get("scope") === "all"
	const urlQuery = params.get("q") ?? ""
	const filter = params.get("section") ?? ""
	const [query, setQuery] = useState(urlQuery)
	const [hash, setHash] = useState(getHash)
	const [limit, setLimit] = useState(BATCH)
	const searchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
	const indexCache = useRef<ReaderSearchEntry[] | undefined>(undefined)
	const deferred = useDeferredValue(query.trim())
	const match = useMemo(() => compileSearch(deferred), [deferred])
	useEffect(() => {setQuery(urlQuery)}, [urlQuery])
	useEffect(() => {
		const hashChanged = () => setHash(getHash())
		const restored = () => {clearTimeout(searchTimer.current); setQuery(new URLSearchParams(window.location.search).get("q") ?? ""); hashChanged()}
		window.addEventListener("popstate", restored)
		window.addEventListener("hashchange", hashChanged)
		return () => {clearTimeout(searchTimer.current); window.removeEventListener("popstate", restored); window.removeEventListener("hashchange", hashChanged)}
	}, [])
	useEffect(() => {setLimit(BATCH)}, [deferred, filter, all])
	const unit = useReaderResource(signal => repository.loadUnit(selected, signal), [repository, selected.id], !all)
	const index = useReaderResource(async signal => {
		if (indexCache.current) return indexCache.current
		const entries = await repository.loadSearchIndex(manifest, signal)
		if (!signal.aborted) indexCache.current = entries
		return entries
	}, [repository, manifest], all && Boolean(deferred))
	const preparedUnit = useMemo(() => unit.data?.rows.map(row => prepare(row, selected.unit_id)) ?? [], [unit.data, selected])
	const preparedIndex = useMemo(() => index.data?.map(row => ({...prepare(row, row.unit_id), unitId:row.unit_id})) ?? [], [index.data])
	const localRows = useMemo(() => preparedUnit.filter(match), [preparedUnit, match])
	const hits = useMemo(() => all && deferred ? preparedIndex.filter(match) : [], [all, deferred, match, preparedIndex])
	const counts = useMemo(() => {
		const counts:Record<string,number> = {}
		for (const {row} of hits) counts[row.kind] = (counts[row.kind] ?? 0) + 1
		return counts
	}, [hits])
	const filtered = useMemo(() => filter ? hits.filter(hit => hit.row.kind === filter) : hits, [hits, filter])
	useEffect(() => {
		if (all || !hash || unit.status !== "ready" || unit.data.id !== selected.id) return
		const target = document.getElementById(hash)
		if (target) {target.scrollIntoView({block:"center"}); target.focus({preventScroll:true})}
	}, [hash, unit.data, selected.id, all])
	function change(values: Record<string,string>, ref = "", replace = false) {
		clearTimeout(searchTimer.current)
		const next = new URLSearchParams(window.location.search)
		for (const [key,value] of Object.entries(values)) {if (value) next.set(key,value); else next.delete(key)}
		const dest = SCREEN.SCRIPT + (next.size ? "?" + next.toString() : "") + (ref ? "#" + encodeURIComponent(ref) : "")
		setHash(ref)
		navigate(dest, {replace})
	}
	function select(unitId:string, ref="") {setQuery(""); change({unit:unitId, scope:"", section:"", q:""}, ref)}
	function type(value:string) {
		setQuery(value)
		clearTimeout(searchTimer.current)
		searchTimer.current = setTimeout(() => {change({q:value}, "", true)}, 350)
	}
	function openHref(unitId:string, ref:string) {return import.meta.env.BASE_URL + "script?unit=" + encodeURIComponent(unitId) + "#" + encodeURIComponent(ref)}
	const kinds = Object.keys(labels).filter(kind => manifest.by_kind[kind])
	const count = all ? filtered.length : localRows.length
	const status = all && !deferred ? manifest.counts.rows.toLocaleString()+" passages across "+units.length+" scripts"
		: count.toLocaleString()+(all || deferred ? " matching " : " ")+(count === 1 ? "passage" : "passages")
	function follow(event: React.MouseEvent<HTMLAnchorElement>,unitId:string,ref:string) {
		if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {event.preventDefault();select(unitId,ref)}
	}
	return <section className="mao-reader-content reader-shell shell compact" aria-label="Kagetsu Tohya bilingual script">
		<div className="reader-controls" id="reader-controls" aria-label="Script controls">
			<div className="control"><label htmlFor="kt-section">Section</label>
				<select id="kt-section" value={selected.kind} disabled={all} onChange={e => select(units.find(u => u.kind === e.target.value)!.unit_id)}>
					{kinds.map(k => <option key={k} value={k}>{labels[k]}</option>)}
				</select>
			</div>
			<div className="control"><label htmlFor="kt-unit">Script</label><div className="script-picker">
				<button type="button" aria-label="Previous script" disabled={all || selectedIndex === 0} onClick={() => select(units[selectedIndex-1].unit_id)}>←</button>
				<select id="kt-unit" value={selected.unit_id} disabled={all} onChange={e => select(e.target.value)}>
					<optgroup label={labels[selected.kind]}>{inSection.map(u => <option value={u.unit_id} key={u.id}>{u.display_label} · {u.line_count.toLocaleString()} passages</option>)}</optgroup>
				</select>
				<button type="button" aria-label="Next script" disabled={all || selectedIndex === units.length-1} onClick={() => select(units[selectedIndex+1].unit_id)}>→</button>
			</div></div>
			<fieldset className="search-scope"><legend>Search scope</legend><div className="scope-options">
				<label><input type="radio" name="scope" value="unit" checked={!all} onChange={() => change({scope:"", section:"", q:query})}/><span>Current script</span></label>
				<label><input type="radio" name="scope" value="all" checked={all} onChange={() => change({scope:"all", section:"", q:query})}/><span>All scripts</span></label>
			</div></fieldset>
			<div className="control"><label htmlFor="kt-search">Search</label><input id="kt-search" type="search" value={query} onChange={e => type(e.target.value)} placeholder="English, Japanese, script, ref…" aria-describedby="search-status" /></div>
			<div className="result-count" id="search-status" role="status" aria-live="polite" aria-atomic="true">{status}</div>
		</div>
		{all ? <section className="concordance" aria-label="Corpus concordance">
			<div className="script-meta concordance-meta"><div><p className="eyebrow">All {units.length} scripts</p><h2>Corpus concordance</h2></div>
				{deferred && index.status==="ready" && <p>{status}</p>}</div>
			{!deferred ? <div className="concordance-prompt"><p className="eyebrow">Full-corpus search</p><h2>Search all {manifest.counts.rows.toLocaleString()} passages</h2><p>Enter a Japanese or English phrase, a script ID, or an exact passage reference to search the complete work.</p></div>
				: index.status === "error" ? <p role="alert">{index.error.message}</p> : index.status === "loading" ? <p role="status">Searching the complete corpus…</p>
				: <><nav className="concordance-route-filter" aria-label="Filter concordance results by section">{["", ...kinds].map(k => <button type="button" key={k} className={k === filter ? "is-active" : undefined} aria-pressed={k === filter} disabled={k ? !counts[k] : !hits.length} onClick={() => change({section:k, q:query})}>{labels[k] ?? "All sections"} <span>{(k ? counts[k] ?? 0 : hits.length).toLocaleString()}</span></button>)}</nav>
					{!filtered.length && <p className="mao-empty">No passages match this query in the selected section.</p>}
					<div id="concordance-results" className="concordance-results">{filtered.slice(0,limit).map(({row,unitId}) => <article className="concordance-hit" key={row.ref}><header className="concordance-hit-link"><span>{labels[row.kind]} · {byUnit.get(unitId)?.display_label}</span><code>{row.ref}</code><a href={openHref(unitId, row.ref)} onClick={e => follow(e,unitId,row.ref)}><strong>Open in script →</strong></a></header><div className="concordance-hit-grid"><Cells row={row} query={deferred} result/></div></article>)}</div>
					{filtered.length > limit && <button type="button" className="concordance-more" onClick={() => setLimit(limit+BATCH)}>Show next <span>{Math.min(BATCH, filtered.length-limit)} passages</span></button>}
				</>}
		</section> : <>
			<div className="script-meta"><h2>{selected.display_label}</h2><p>{selected.line_count.toLocaleString()} source passages</p></div>
			{unit.status === "error" ? <p role="alert">{unit.error.message}</p> : unit.status === "loading" || unit.data.id !== selected.id ? <p role="status">Opening the script…</p>
				: !localRows.length ? <p className="mao-empty">No passages in this script match the query.</p> : <div className="script-lines" id="script-results">
					{localRows.map(({row}) => <article id={row.ref} className={"script-line" + (row.ref===hash?" script-line-target":"")} data-line-ref={row.ref} key={row.ref} tabIndex={-1}><a className="line-ref" href={openHref(selected.unit_id,row.ref)} aria-label={"Passage " + row.ordinal} onClick={e => follow(e,selected.unit_id,row.ref)}>{row.ordinal}</a><Cells row={row} query={deferred}/></article>)}</div>}
			<a className="back-to-controls" href="#reader-controls">Back to controls ↑</a>
		</>}
	</section>
}
