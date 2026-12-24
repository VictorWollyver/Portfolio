import { type Project, projects } from "@/data/projects";
import type { CSSProperties } from "react";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";

const ProjectRow = ({
	name,
	type,
	description,
	technologies,
	url,
}: Project) => {
	const className =
		"group grid items-center gap-x-8 gap-y-3 py-7 lg:grid-cols-[140px_minmax(0,1fr)_minmax(0,auto)_32px]";
	const content = (
		<>
			<p className="label text-subtle">{type}</p>
			<div className="flex flex-col gap-2">
				<h3
					className={`font-display text-[40px] font-semibold uppercase leading-none tracking-[0.02em] md:text-[56px] ${url ? "transition-colors duration-200 group-hover:text-primary-text" : ""}`}
				>
					{name}
				</h3>
				<p className="text-muted">{description}</p>
			</div>
			<ul className="flex flex-wrap gap-1.5 lg:justify-end">
				{technologies.map((technology) => (
					<li
						key={technology}
						className="label rounded-ds bg-surface-2 px-2 py-1.5 text-muted"
					>
						{technology}
					</li>
				))}
			</ul>
			{url && (
				<span className="flex items-center gap-2 text-muted transition duration-200 group-hover:text-primary-text motion-safe:group-hover:translate-x-1 lg:justify-end">
					<span className="label lg:sr-only">Abrir projeto</span>
					<Icon name="external" size={22} />
				</span>
			)}
		</>
	);

	return url ? (
		<a
			href={url}
			target="_blank"
			rel="noopener noreferrer"
			className={className}
		>
			{content}
		</a>
	) : (
		<div className={className}>{content}</div>
	);
};

const ProjectsPage = () => {
	return (
		<section
			id="projetos"
			className="container-ds flex flex-col gap-10 py-12 md:pb-24"
		>
			<SectionTitle
				eyebrow="02 · Projetos"
				title="Projetos"
				description="Do projeto de curso ao sistema em produção."
			/>
			<ul className="border-b border-line-strong">
				{projects.map((project, index) => (
					<li
						key={project.name}
						data-reveal=""
						style={{ "--i": index } as CSSProperties}
						className="border-t border-line-strong"
					>
						<ProjectRow {...project} />
					</li>
				))}
			</ul>
		</section>
	);
};

export default ProjectsPage;
