import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/data/site";
import Icon, { type IconName } from "./Icon";
import PostEmailForm from "./PostEmailForm";
import SectionTitle from "./SectionTitle";

const channels: {
	icon: IconName;
	label: string;
	text: string;
	href: string;
}[] = [
	{ icon: "mail", label: "E-mail", text: EMAIL, href: `mailto:${EMAIL}` },
	{
		icon: "phone",
		label: "Celular",
		text: "(19) 98117-1034",
		href: "tel:+5519981171034",
	},
	{
		icon: "external",
		label: "LinkedIn",
		text: "Abrir perfil",
		href: LINKEDIN_URL,
	},
	{
		icon: "external",
		label: "GitHub",
		text: "Ver repositórios",
		href: GITHUB_URL,
	},
];

const ContactPage = () => {
	return (
		<section
			id="contato"
			className="container-ds flex flex-col gap-10 pt-12 pb-20 md:pb-28"
		>
			<SectionTitle eyebrow="03 · Contato" title="Contato" />
			<div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14">
				<div data-reveal="" className="flex flex-col gap-7">
					<p className="font-display text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-balance md:text-[40px]">
						Gostou do que viu? Vamos{" "}
						<span className="text-primary-text">conversar</span>.
					</p>
					<p className="max-w-[460px] text-[17px] leading-[1.55] text-muted">
						Mande uma mensagem pelo formulário ou chame direto por um dos canais
						abaixo.
					</p>
					<ul className="border-b border-line">
						{channels.map(({ icon, label, text, href }) => (
							<li key={label} className="border-t border-line">
								<a
									href={href}
									className="grid min-h-[52px] grid-cols-[20px_72px_minmax(0,1fr)] items-center gap-3 transition-colors duration-150 hover:text-primary-text"
								>
									<span className="text-primary-text">
										<Icon name={icon} />
									</span>
									<span className="label text-subtle">{label}</span>
									<span className="text-[15px] break-words sm:text-base">
										{text}
									</span>
								</a>
							</li>
						))}
					</ul>
				</div>
				<PostEmailForm />
			</div>
		</section>
	);
};

export default ContactPage;
