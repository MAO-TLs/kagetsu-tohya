import {lazy, Suspense, useCallback, useEffect, useRef, useState} from "react"
import {AnimatePresence, LazyMotion, domAnimation} from "motion/react"
import {Redirect, Route, Switch, useLocation} from "wouter"
import HarvestWind from "app/components/HarvestWind"
import DisclaimerScreen from "app/screens/DisclaimerScreen"
import DailyMessageScreen from "app/screens/DailyMessageScreen"
import {displayMode, screenForPathname, SCREEN} from "app/utils/display"
import {DailyMessage, markDailyMessageRead, pickDailyMessage} from "@features/title-menu/utils/daily-message"
import {imageSrc} from "translation/assets"
import {waitLanguageLoad} from "translation/lang"
import {settings} from "engine/settings"

const ConfigScreen = lazy(() => import("app/screens/ConfigScreen"))
const DailyMessagesScreen = lazy(() => import("app/screens/DailyMessagesScreen"))
const DreamsScreen = lazy(() => import("app/screens/DreamsScreen"))
const ExtraShell = lazy(() => import("app/layouts/ExtraShell"))
const FlowchartScreen = lazy(() => import("app/screens/FlowchartScreen"))
const GalleryScreen = lazy(() => import("app/screens/GalleryScreen"))
const HelpScreen = lazy(() => import("app/screens/HelpScreen"))
const LoadScreen = lazy(() => import("app/screens/LoadScreen"))
const SceneReplayScreen = lazy(() => import("app/screens/SceneReplayScreen"))
const SummerFesScreen = lazy(() => import("app/screens/SummerFesScreen"))
const TitleMenuScreen = lazy(() => import("app/screens/TitleMenuScreen"))
const Window = lazy(() => import("app/screens/Window"))

export default function GameRoutes() {
	const [location] = useLocation()
	const pathname = location.split("?")[0].replace(/\/+$/, "") || "/"

	useEffect(() => {
		const screen = screenForPathname(pathname)
		if (displayMode.screen !== screen) displayMode.screen = screen
	}, [pathname])

	const [showDisclaimer, setShowDisclaimer] = useState(() =>
		pathname === SCREEN.TITLE && !sessionStorage.getItem("kt_disclaimer_seen"))
	const [dailyMessage, setDailyMessage] = useState<DailyMessage | null>(null)
	const dailyMessageRef = useRef<DailyMessage | null>(null)
	const [showDailyMessage, setShowDailyMessage] = useState(false)
	const showIntro = showDisclaimer || showDailyMessage

	useEffect(() => {
		if (showIntro) document.documentElement.dataset.preloading = "disclaimer"
		else delete document.documentElement.dataset.preloading
		return () => { delete document.documentElement.dataset.preloading }
	}, [showIntro])

	useEffect(() => {
		if (!showDisclaimer || !settings.dailyMessage) return
		let cancelled = false
		waitLanguageLoad().then(() => {
			if (cancelled) return
			const message = pickDailyMessage()
			if (!message) return
			for (const id of [message.bg, message.fg])
				if (id) new Image().src = imageSrc(id)
			dailyMessageRef.current = message
			setDailyMessage(message)
		})
		return () => { cancelled = true }
	}, [showDisclaimer])

	const acceptDisclaimer = useCallback(() => {
		sessionStorage.setItem("kt_disclaimer_seen", "true")
		if (dailyMessageRef.current) markDailyMessageRead(dailyMessageRef.current.id)
		setShowDailyMessage(dailyMessageRef.current != null)
		setShowDisclaimer(false)
	}, [])

	const isExtra = [SCREEN.GALLERY, SCREEN.SCENES, SCREEN.SUMMER_FES, SCREEN.DREAMS, SCREEN.DAILY_MESSAGES, SCREEN.HELP]
		.some(path => pathname.startsWith(path))
	const keyPresence = isExtra ? "extra" : pathname
	const showBackdrop = pathname !== SCREEN.WINDOW
	const titleKey = showIntro ? "title-behind-disclaimer" : "title"

	return (
		<LazyMotion features={domAnimation} strict>
			<HarvestWind active={showBackdrop && !showIntro} still={pathname !== SCREEN.TITLE} />
			<div className="page-backdrop" data-variant={pathname === SCREEN.TITLE ? "title" : "default"} aria-hidden />
			<Suspense fallback={null}>
				<AnimatePresence mode="wait">
					<Switch location={pathname} key={keyPresence}>
						<Route path={SCREEN.TITLE}><TitleMenuScreen key={titleKey} /></Route>
						<Route path={SCREEN.LOAD}><LoadScreen /></Route>
						<Route path={SCREEN.CONFIG}><ConfigScreen /></Route>
						<Route path={SCREEN.GALLERY}><ExtraShell><GalleryScreen /></ExtraShell></Route>
						<Route path={`${SCREEN.SCENES}/:sceneId`}><ExtraShell><SceneReplayScreen /></ExtraShell></Route>
						<Route path={SCREEN.SCENES}><ExtraShell><FlowchartScreen /></ExtraShell></Route>
						<Route path={SCREEN.SUMMER_FES}><ExtraShell><SummerFesScreen /></ExtraShell></Route>
						<Route path={SCREEN.DREAMS}><ExtraShell><DreamsScreen /></ExtraShell></Route>
						<Route path={SCREEN.HELP}><ExtraShell><HelpScreen /></ExtraShell></Route>
						<Route path={SCREEN.DAILY_MESSAGES}><ExtraShell><DailyMessagesScreen /></ExtraShell></Route>
						<Route path={SCREEN.WINDOW}><Window /></Route>
						<Route><Redirect to={SCREEN.HOME} /></Route>
					</Switch>
				</AnimatePresence>
			</Suspense>
			<AnimatePresence>
				{showDisclaimer && <DisclaimerScreen key="disclaimer" onAccept={acceptDisclaimer} />}
				{showDailyMessage && dailyMessage && <DailyMessageScreen key="daily-message" message={dailyMessage} onClose={() => setShowDailyMessage(false)} />}
			</AnimatePresence>
		</LazyMotion>
	)
}
