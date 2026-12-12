export const RESTRICTED_SCENE_IMAGE_IDS = new Set(
	["ren", "yume"].flatMap(character =>
		Array.from(
			{length: 9},
			(_, index) => `event/${character}_h${String(index + 1).padStart(2, "0")}`,
		),
	),
)

export function isRestrictedSceneImage(imageId: string): boolean {
	return RESTRICTED_SCENE_IMAGE_IDS.has(imageId)
}
