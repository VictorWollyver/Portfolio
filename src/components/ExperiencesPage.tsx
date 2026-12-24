import { type Experience, experiences } from "@/data/experiences";
import Eyebrow from "./Eyebrow";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";

/* A experiência atual fica em um card claro; as anteriores, no tema da página. */
const ExperienceCard = ({
	experience: { company, role, period, description, path, highlights },
	isCurrent,
}: { experience: Experience; isCurrent: boolean }) => (
	<article
		data-reveal=""
		{...(isCurrent && { "data-site": "portfolio", "data-theme": "light" })}
		className="flex flex-col gap-7 rounded-ds border border-line bg-surface p-6 text-ink md:p-10"
	>
		<div className="flex flex-col gap-3">
			<div className="flex flex-wrap justify-between gap-x-4 gap-y-2">
				<Eyebrow>{role}</Eyebrow>
				<p className="label text-subtle">{period}</p>
			</div>
			<h3 className="font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.02em] md:text-[40px]">
				{company}
			</h3>
			<p className="max-w-[640px] text-[17px] leading-[1.55] text-pretty text-muted">
				{description}
			</p>
		</div>

		{path && (
			<ol aria-label="Promoções" className="grid grid-cols-3">
				{path.map(({ role, since }, index) => {
					const isLast = index === path.length - 1;
					return (
						<li key={role} className="relative flex flex-col gap-1 pt-5 pr-2">
							<span
								aria-hidden="true"
								className={`absolute top-[3.5px] right-0 left-0 h-px ${isLast ? "bg-line" : "bg-primary"}`}
							/>
							<span
								aria-hidden="true"
								className="absolute top-0 left-0 size-2 bg-primary"
							/>
							<span className="font-semibold">{role}</span>
							<span className="label text-subtle">{since}</span>
						</li>
					);
				})}
			</ol>
		)}

		<ul
			className={`grid gap-x-8 gap-y-7 border-t border-line pt-7 sm:grid-cols-2 ${highlights.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
		>
			{highlights.map(({ icon, title, text }) => (
				<li key={title} className="flex flex-col gap-2">
					<span className="text-primary-text">
						<Icon name={icon} size={22} />
					</span>
					<h4 className="font-semibold">{title}</h4>
					<p className="text-sm text-pretty text-muted">{text}</p>
				</li>
			))}
		</ul>
	</article>
);

const ExperiencesPage = () => {
	return (
		<section
			id="experiencia"
			className="container-ds flex flex-col gap-10 py-12 md:pb-24"
		>
			<SectionTitle eyebrow="01 · Experiência" title="Experiência" />
			<div className="flex flex-col gap-6">
				{experiences.map((experience, index) => (
					<ExperienceCard
						key={experience.company}
						experience={experience}
						isCurrent={index === 0}
					/>
				))}
			</div>
		</section>
	);
};

export default ExperiencesPage;
