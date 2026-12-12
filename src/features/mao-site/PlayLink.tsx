import type {ComponentPropsWithoutRef} from "react"

// A game session owns long-lived input, graphics, and audio singletons.
// A real document navigation makes browser Back restore a game-free reader.
export function PlayLink(props: Omit<ComponentPropsWithoutRef<"a">, "href">) {
	return <a {...props} href={import.meta.env.BASE_URL + "play"} />
}
