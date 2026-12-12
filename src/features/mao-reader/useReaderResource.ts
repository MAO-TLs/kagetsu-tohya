import {useEffect, useState, type DependencyList} from "react"

export type ReaderResource<T> =
	| {status: "loading"; data?: undefined; error?: undefined}
	| {status: "ready"; data: T; error?: undefined}
	| {status: "error"; data?: undefined; error: Error}

export function useReaderResource<T>(
	loader: (signal: AbortSignal) => Promise<T>,
	dependencies: DependencyList,
	enabled = true,
): ReaderResource<T> {
	const [resource, setResource] = useState<ReaderResource<T>>({status: "loading"})
	useEffect(() => {
		if (!enabled) return
		const controller = new AbortController()
		setResource({status: "loading"})
		loader(controller.signal).then(
			data => { if (!controller.signal.aborted) setResource({status: "ready", data}) },
			error => { if (!controller.signal.aborted) setResource({status: "error", error: error instanceof Error ? error : new Error(String(error))}) },
		)
		return () => controller.abort()
		// The explicit dependencies control the caller-owned loader closure.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [enabled, ...dependencies])
	return resource
}
