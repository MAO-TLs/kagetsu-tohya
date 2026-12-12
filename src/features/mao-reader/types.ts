export type ReaderEnglishStatus = "bound" | "pending_first_pass"

export interface ReaderUnitSummary {
	id: string
	unit_id: string
	label: string
	display_label: string
	kind: string
	order: number
	line_count: number
	bound_count: number
	pending_count: number
	path: string
	byte_count?: number
	sha256?: string
}

export interface ReaderManifest {
	schema: "mao-kagetsu-reader-manifest/1"
	work: string
	package_status: "private_staging" | "complete"
	public_ready: boolean
	counts: {
		rows: number
		bound: number
		pending: number
		units: number
		critical_notes: number
		critical_notes_presented: number
	}
	by_kind: Record<string, {units: number; rows: number}>
	artifacts: {
		critical_notes: {path: string; byte_count: number; sha256: string}
		search_index: {path: string; byte_count: number; sha256: string}
		units: ReaderUnitSummary[]
	}
}

export interface ReaderRow {
	ordinal: number
	ref: string
	kind: string
	japanese: string
	mao_english: string | null
	english_status: ReaderEnglishStatus
	critical_note_ids?: string[]
}

/** The private preview intentionally omits the critical edition and its hashes. */
export type BrowseManifest = Omit<ReaderManifest, "counts" | "artifacts"> & {
	counts: Pick<ReaderManifest["counts"], "rows" | "bound" | "pending" | "units">
	artifacts: {search_index: {path: string}; units: ReaderUnitSummary[]}
}

export interface ReaderUnit {
	schema: "mao-kagetsu-reader-unit/1"
	id: string
	unit_id: string
	label: string
	display_label: string
	kind: string
	order: number
	line_count: number
	bound_count: number
	pending_count: number
	rows: ReaderRow[]
}

export interface ReaderSearchEntry {
	ordinal: number
	ref: string
	unit_id: string
	kind: string
	japanese: string
	mao_english: string | null
	english_status: ReaderEnglishStatus
}

export interface ReaderCriticalNote {
	note_id: string
	record_type: string
	claim_en: string | null
	target_constraint_en: string | null
	claim_ja?: string
	target_constraint_ja?: string
	evidence: Array<{ref: string; function: string; unit_id: string}>
	unit_scope: string[]
	epistemic_status: string
	evidence_visibility: string
}
