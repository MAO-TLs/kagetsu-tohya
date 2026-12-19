import {Link} from "wouter"
import field from "@assets/images/kagetsu-sunset.webp"
import {SCREEN} from "app/utils/display"
import {useScreenAutoNavigate} from "app/hooks/useScreenAutoNavigate"
import MaoSiteFooter from "./MaoSiteFooter"
import MaoSiteNav from "./MaoSiteNav"
import {PlayLink} from "./PlayLink"
import {useDocumentMetadata} from "./useDocumentMetadata"
import {kagetsuReleaseState as release} from "./release-state"

export default function KagetsuTohyaReleasePage() {
	useScreenAutoNavigate(SCREEN.HOME)
	useDocumentMetadata("Kagetsu Tohya — MAO Translations", "Play Kagetsu Tohya in English or read the Japanese and MAO English scripts side by side.", "/")
	return (
		<div className="tsuki-release-page kt-release-page">
			<main>
				<section className="tsuki-release-hero">
					<img className="tsuki-release-backdrop" src={field} alt="" aria-hidden="true" />
					<img className="tsuki-release-backdrop hero-backdrop-soft" src={field} alt="" aria-hidden="true" />
					<MaoSiteNav currentPage="release" />
					<div className="tsuki-release-hero-grid mao-site-shell">
						<div className="tsuki-release-hero-copy">
							<p className="mao-site-eyebrow">An English translation by MAO</p>
							<h1>KAGETSU<br/>TOHYA</h1>
							<p className="tsuki-release-dek">A complete English browser edition of <em>Kagetsu Tohya</em> (2001)—translated from the Japanese for accuracy, character voice, and natural literary English.</p>
							<div className="tsuki-release-actions">
								<PlayLink className="mao-site-button mao-site-button-primary">Play online <span aria-hidden>→</span></PlayLink>
								<Link className="mao-site-button mao-site-button-secondary" href={SCREEN.SCRIPT}>Read script <span aria-hidden>→</span></Link>
							</div>
							<p className="tsuki-release-compatibility">No download required · Original music, art, and game presentation · Modern desktop browser recommended</p>
						</div>
					</div>
				</section>
				<section className="tsuki-release-strip" aria-label="Edition information">
					<div className="mao-site-shell tsuki-release-grid">
						<div><span>Web version</span><strong>v{release.version}</strong></div>
						<div><span>Coverage</span><strong>Full game · 256 scenes</strong></div>
						<div><span>Reader passages</span><strong>23,087</strong></div>
						<div><span>Status</span><strong>{release.complete ? "Released" : "Unpublished"}</strong></div>
					</div>
				</section>
				<section className="mao-site-section mao-site-shell">
					<div className="mao-site-section-heading">
						<p className="mao-site-eyebrow">Read online</p>
						<h2>The complete work, online</h2>
						<p>Follow the story through its choices, or open the script browser to find a particular exchange in Japanese or English.</p>
					</div>
					<div className="tsuki-release-card-grid">
						<PlayLink className="tsuki-release-card"><span>Play</span><div><h3>Play online</h3><p>The Tsukiweb browser edition</p></div></PlayLink>
						<Link className="tsuki-release-card" href={SCREEN.SCRIPT}><span>Script</span><div><h3>Script</h3><p>23,087 aligned Japanese/English passages</p></div></Link>
					</div>
					<Link className="mao-site-text-link" href={SCREEN.SCRIPT}>Open the script browser <span aria-hidden>→</span></Link>
				</section>
				<section className="tsuki-play-section">
					<div className="mao-site-section mao-site-shell">
						<div className="tsuki-play-heading">
							<div className="mao-site-section-heading">
								<p className="mao-site-eyebrow">Play online</p>
								<h2>Read <em>Kagetsu Tohya</em> in your browser</h2>
							</div>
							<p>Tsukiweb brings the original artwork, music, sound effects, choices, saves, and flowchart to the browser. There is no patch to install.</p>
						</div>
						<PlayLink className="tsuki-play-link"><span>Web</span><div><h3>Open the browser edition</h3><p>Start a new game or return to a save.</p></div><strong>Play online <span aria-hidden>→</span></strong></PlayLink>
						<aside className="tsuki-play-note"><strong>About the web edition</strong><p>MAO supplies the English script. The web edition does not include the omitted adult illustrations.</p></aside>
					</div>
				</section>
				<section className="mao-site-section mao-site-shell tsuki-credits-section">
					<div className="mao-site-section-heading">
						<p className="mao-site-eyebrow">Credits</p><h2>MAO Translations</h2>
					</div>
					<dl>
						<div><dt>Project Lead</dt><dd>MAO</dd></div>
						<div><dt>Translator</dt><dd>GPT-6.2 Astra</dd></div>
						<div><dt>Special Thanks</dt><dd>The People</dd></div>
						<div><dt>Browser Engine</dt><dd><a href="https://github.com/loicfrance/tsukiweb-kt">Tsukiweb KT</a></dd></div>
					</dl>
        <p className="report-link">Found a problem? <a href="mailto:mao-tls@proton.me">Email MAO</a> with the browser and device and a screenshot or passage link.</p>
      </section>
			</main>
			<MaoSiteFooter />
		</div>
	)
}
