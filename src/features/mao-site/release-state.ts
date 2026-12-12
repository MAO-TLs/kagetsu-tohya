const complete = import.meta.env.VITE_KT_RELEASE_STATUS === "complete"

export const kagetsuReleaseState = {
	complete,
	version: import.meta.env.VITE_KT_RELEASE_VERSION || "1.0.0",
} as const
