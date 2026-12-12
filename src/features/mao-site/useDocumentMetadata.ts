import {useEffect} from "react"

export function useDocumentMetadata(title: string, description: string, path: string) {
	useEffect(() => {
		const previousTitle = document.title
		document.title = title
		const descriptionElement = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
		const previousDescription = descriptionElement?.content
		if (descriptionElement) descriptionElement.content = description
		let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
		const createdCanonical = !canonical
		if (!canonical) {
			canonical = document.createElement("link")
			canonical.rel = "canonical"
			document.head.appendChild(canonical)
		}
		const previousCanonical = canonical.href
		canonical.href = new URL(`${import.meta.env.BASE_URL}${path.replace(/^\//u, "")}`, window.location.origin).href
		const social = [
			['meta[property="og:title"]', title], ['meta[name="twitter:title"]', title],
			['meta[property="og:description"]', description], ['meta[name="twitter:description"]', description],
			['meta[property="og:url"]', canonical.href],
		].map(([selector, value]) => {
			const el = document.head.querySelector<HTMLMetaElement>(selector)
			const previous = el?.content
			if (el) el.content = value
			return () => {if (el && previous !== undefined) el.content = previous}
		})
		return () => {
			document.title = previousTitle
			social.forEach(restore => restore())
			if (descriptionElement && previousDescription !== undefined) descriptionElement.content = previousDescription
			if (createdCanonical) canonical?.remove()
			else if (canonical) canonical.href = previousCanonical
		}
	}, [description, path, title])
}
