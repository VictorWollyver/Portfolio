import Icon from "./Icon";
import Wordmark from "./Wordmark";
import { RESUME_URL } from "@/data/site";

const links = [
	{ href: "#experiencia", label: "Experiência" },
	{ href: "#projetos", label: "Projetos" },
	{ href: "#contato", label: "Contato" },
];

const Header = () => {
	return (
		<header id="inicio" className="border-b border-line">
			<div className="container-ds flex flex-wrap items-center gap-x-3 py-3">
				<a
					href="#inicio"
					aria-label="Portfólio, início"
					className="mr-auto flex min-h-11 items-center"
				>
					<Wordmark>Portfólio</Wordmark>
				</a>

				<nav
					aria-label="Principal"
					className="order-last -mx-3 w-[calc(100%+24px)] sm:order-none sm:mx-0 sm:w-auto"
				>
					<ul className="flex">
						{links.map(({ href, label }) => (
							<li key={href}>
								<a
									href={href}
									className="label flex min-h-11 items-center px-3 transition-colors duration-150 hover:text-primary-text"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<a
					href={RESUME_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="label flex min-h-11 items-center gap-2 rounded-ds border border-ink px-4 transition-colors duration-150 hover:bg-surface-2"
				>
					Currículo
					<Icon name="download" size={14} />
				</a>
			</div>
		</header>
	);
};

export default Header;
