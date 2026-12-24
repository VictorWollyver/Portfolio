import { GITHUB_URL, LINKEDIN_URL } from "@/data/site";
import Wordmark from "./Wordmark";

const Footer = () => {
	return (
		<footer
			data-site="portfolio"
			data-theme="dark"
			className="bg-surface-2 text-ink"
		>
			<div className="container-ds flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
				<div className="flex items-center gap-4">
					<Wordmark>VW</Wordmark>
					<span aria-hidden="true" className="h-6 w-px bg-line-strong" />
					<span className="label text-muted">Portfólio</span>
				</div>
				<nav aria-label="Rodapé" className="flex gap-6">
					<a
						href={LINKEDIN_URL}
						className="label flex min-h-11 items-center text-muted transition-colors duration-150 hover:text-ink"
					>
						LinkedIn
					</a>
					<a
						href={GITHUB_URL}
						className="label flex min-h-11 items-center text-muted transition-colors duration-150 hover:text-ink"
					>
						GitHub
					</a>
				</nav>
			</div>
		</footer>
	);
};

export default Footer;
