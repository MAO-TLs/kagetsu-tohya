import {useCallback, useEffect, useState} from "react"
import {CommonProvider} from "@tsukiweb/common/context"
import {mountDialogManager} from "@tsukiweb/common/ui-core/components/ModalPrompt"
import {initFileHandling, registerFileHandler} from "@tsukiweb/common/utils/pwa-file-handlers"
import {useObserved, useObserver} from "@tsukiweb/common/utils/Observer"
import {Slide, ToastContainer} from "react-toastify"
import {importedImages, loadImportedImages, releaseImportedImageUrls} from "engine/imported-images"
import {importGameDataFromFile} from "engine/pwa-file-handler"
import {settings} from "engine/settings"
import cg from "features/gallery/utils/gallery"
import {BADGES_DEFINES} from "features/flowchart/components/badges"
import {imageSrc} from "translation/assets"
import {getLocale, StringsProvider, useStrings} from "translation/lang"
import {FULLSAVE_EXT} from "app/utils/constants"
import AppEffects from "app/components/AppEffects"
import GameRoutes from "app/components/GameRoutes"

let initialization: Promise<void> | undefined

function initializeGameRuntime(): Promise<void> {
	if (!initialization) {
		mountDialogManager()
		registerFileHandler(FULLSAVE_EXT, importGameDataFromFile)
		initFileHandling()
		initialization = loadImportedImages()
	}
	return initialization
}

function LocaleSetter() {
	useObserver(() => {
		document.documentElement.setAttribute("lang", getLocale())
	}, settings, "language")
	return null
}

export default function GameShell() {
	return <StringsProvider><GameRuntime /></StringsProvider>
}

function GameRuntime() {
	const [ready, setReady] = useState(false)
	const strings = useStrings()
	useObserved(settings, "eroBlur")
	const [urls] = useObserved(importedImages, "urls")
	const resolveImage = useCallback<typeof imageSrc>((...args) => imageSrc(...args), [urls])

	useEffect(() => {
		let active = true
		initializeGameRuntime().then(() => {
			if (active) setReady(true)
		})
		return () => { active = false }
	}, [])
	useEffect(releaseImportedImageUrls, [urls])

	if (!ready)
		return <div className="mao-route-loading" role="status">Loading the browser edition…</div>

	return (
		<div className="mao-game-runtime" style={{display: "contents"}} onContextMenu={event => {
			if (!(event.target instanceof Element) || !event.target.closest('input, textarea, [contenteditable="true"]'))
				event.preventDefault()
		}}>
			<svg viewBox="0 0 0 0" style={{position: "absolute", height: 0, width: 0}}>{BADGES_DEFINES}</svg>
			<LocaleSetter />
			<CommonProvider config={{
				imageSrc: resolveImage,
				cg: {shouldBlur: cg.shouldBlur, shouldFrame: cg.isInGallery},
				hints: {back: strings.back, confirm: strings["hint-confirm"], navigate: strings["hint-navigate"]},
			}}>
				<AppEffects><GameRoutes /></AppEffects>
				<ToastContainer
					transition={Slide}
					position="bottom-right"
					autoClose={3000}
					closeButton={false}
					pauseOnFocusLoss={false}
					draggable
					theme="dark"
				/>
			</CommonProvider>
		</div>
	)
}
