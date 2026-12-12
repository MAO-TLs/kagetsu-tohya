import { Router } from "wouter";
import AnimatedRoutes from '../../app/components/AnimatedRoutes';
import { ErrorBoundary, getErrorMessage } from "react-error-boundary";

const ROUTER_BASE = import.meta.env.BASE_URL.replace(/\/$/, "") || "/"

function PublicCrash({error}: {error: unknown}) {
	return (
		<div className="mao-public-crash" role="alert">
			<p>Something went wrong.</p>
			<pre>{getErrorMessage(error)}</pre>
			<a href={import.meta.env.BASE_URL}>Return to the release page</a>
		</div>
	)
}

function App() {
	return (
		<ErrorBoundary FallbackComponent={PublicCrash}>
			<Router base={ROUTER_BASE}>
				<AnimatedRoutes />
			</Router>
		</ErrorBoundary>
	)
}

export default App
