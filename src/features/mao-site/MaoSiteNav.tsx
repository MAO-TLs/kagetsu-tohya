import {Link} from "wouter"
import {SCREEN} from "app/utils/display"
import "./mao-site.scss"
import "./wordmark.css"
import "./publication-v2.css";
import {PlayLink} from "./PlayLink"

export type MaoSitePage = "release" | "play" | "script"

export default function MaoSiteNav({currentPage}: {currentPage: MaoSitePage}) {
	return (
		<nav className="mao-site-nav mao-site-shell mao-template-nav mao-template-shell nav shell" aria-label="Primary navigation">
			<a className="mao-site-wordmark mao-template-wordmark wordmark" href={import.meta.env.DEV ? "/" : "https://mao-tls.github.io/"}>MAO Translations</a>
			<div className="mao-site-nav-links mao-template-nav-links nav-links">
				<Link href={SCREEN.HOME} aria-current={currentPage === "release" ? "page" : undefined}>Release</Link>
				<PlayLink aria-current={currentPage === "play" ? "page" : undefined}>Play online</PlayLink>
				<Link href={SCREEN.SCRIPT} aria-current={currentPage === "script" ? "page" : undefined}>Script</Link>
				<a href="https://github.com/MAO-TLs/kagetsu-tohya">GitHub</a>
			</div>
		</nav>
	)
}
