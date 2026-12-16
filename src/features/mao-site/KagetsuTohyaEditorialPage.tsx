import {useMemo, useState} from "react"
import {SCREEN} from "app/utils/display"
import {useScreenAutoNavigate} from "app/hooks/useScreenAutoNavigate"
import {KagetsuReaderRepository} from "features/mao-reader/data"
import KagetsuScriptReader from "features/mao-reader/KagetsuScriptReader"
import {useReaderResource} from "features/mao-reader/useReaderResource"
import MaoSiteFooter from "./MaoSiteFooter"
import MaoSiteNav from "./MaoSiteNav"
import {useDocumentMetadata} from "./useDocumentMetadata"
import {kagetsuReleaseState as release} from "./release-state"

export default function KagetsuTohyaEditorialPage(_props: {page?: "script"}) {
	const repository = useMemo(() => new KagetsuReaderRepository(), [])
	const [attempt, setAttempt] = useState(0)
	const manifest = useReaderResource(signal => repository.loadManifest(signal), [repository, attempt])
	useScreenAutoNavigate(SCREEN.SCRIPT)
	useDocumentMetadata("Kagetsu Tohya script browser | MAO Translations",
		"Read the Kagetsu Tohya Japanese and MAO English scripts side by side.", "/script/")
	return <div className="mao-public-page kt-editorial-page mao-reader-shell reader-page" role="document">
		<header className="reader-header">
			<MaoSiteNav currentPage="script" />
			<div className="shell reader-intro">
				<p className="eyebrow">Kagetsu Tohya · Script version v{release.version}</p>
				<h1>Script browser</h1>
				<label className="reader-help"><input type="checkbox" aria-controls="reader-guide" />Reader help</label><p id="reader-guide">Search all 23,087 passages or browse the 969 script units. Read the Japanese beside the v{release.version} MAO English translation and link directly to any passage.</p>
			</div>
		</header>
		<main className="mao-reader-main" id="mao-reader-top">
			{manifest.status === "loading" ? <div className="kt-reader-state" role="status">Opening the script browser…</div>
				: manifest.status === "error" ? <div className="kt-reader-state error" role="alert">The script data could not be loaded.<button className="kt-load-more" onClick={() => setAttempt(n => n + 1)}>Try again</button></div>
				: <KagetsuScriptReader manifest={manifest.data} />}
		</main>
		<MaoSiteFooter />
	</div>
}
