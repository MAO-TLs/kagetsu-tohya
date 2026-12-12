import {lazy, Suspense, useEffect} from "react"
import {Redirect, Route, Switch, useLocation} from "wouter"
import "@tsukiweb/common/styles/main.scss"
import "../styles/App.scss"
import "@tsukiweb/common/graphics/styles/graphics.scss"
import {displayMode, isGameScreen, screenForPathname, SCREEN} from "app/utils/display"
import KagetsuTohyaReleasePage from "features/mao-site/KagetsuTohyaReleasePage"
import KagetsuTohyaEditorialPage from "features/mao-site/KagetsuTohyaEditorialPage"

// This is the only import edge from the public document routes into the game.
// Vite keeps the entire visual-novel runtime in a separate lazy chunk.
const GameShell = lazy(() => import("app/components/GameShell"))

export default function AnimatedRoutes() {
	const [location] = useLocation()
	const pathname = location.split("?")[0]
	const routeScreen = screenForPathname(pathname)

	useEffect(() => {
		if (displayMode.screen !== routeScreen)
			displayMode.screen = routeScreen
	}, [routeScreen])

	return (
		<Suspense fallback={<div className="mao-route-loading" role="status">Loading…</div>}>
			<Switch location={pathname}>
				<Route path={SCREEN.HOME}><KagetsuTohyaReleasePage /></Route>
				<Route path={SCREEN.SCRIPT}><KagetsuTohyaEditorialPage page="script" /></Route>
				{isGameScreen(routeScreen) && <Route><GameShell /></Route>}
				<Route><Redirect to={SCREEN.HOME} /></Route>
			</Switch>
		</Suspense>
	)
}
