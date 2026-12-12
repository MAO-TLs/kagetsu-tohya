import type {
	BrowseManifest,
	ReaderCriticalNote,
	ReaderManifest,
	ReaderSearchEntry,
	ReaderUnit,
	ReaderUnitSummary,
} from "./types"

const assertResponse = async (response: Response): Promise<Response> => {
	if (!response.ok)
		throw new Error(`Reader package request failed (${response.status})`)
	return response
}

export const maoReaderBaseUrl = (): string =>
	`${import.meta.env.BASE_URL}static/mao-reader/`

export class KagetsuReaderRepository {
	constructor(readonly baseUrl = maoReaderBaseUrl()) {}

	private async loadJson<T>(relativePath: string, signal?: AbortSignal): Promise<T> {
		const response = await assertResponse(await fetch(new URL(relativePath, new URL(this.baseUrl, window.location.origin)), {
			signal,
			cache: "no-store",
		}))
		return response.json() as Promise<T>
	}

	loadManifest(signal?: AbortSignal): Promise<BrowseManifest> {
		return this.loadJson("manifest.json", signal)
	}

	loadUnit(unit: ReaderUnitSummary, signal?: AbortSignal): Promise<ReaderUnit> {
		return this.loadJson(unit.path, signal)
	}

	async loadSearchIndex(manifest: BrowseManifest, signal?: AbortSignal): Promise<ReaderSearchEntry[]> {
		const payload = await this.loadJson<{entries: ReaderSearchEntry[]}>(manifest.artifacts.search_index.path, signal)
		return payload.entries
	}

	async loadCriticalNotes(manifest: ReaderManifest, signal?: AbortSignal): Promise<ReaderCriticalNote[]> {
		const payload = await this.loadJson<{notes: ReaderCriticalNote[]}>(manifest.artifacts.critical_notes.path, signal)
		return payload.notes
	}
}
