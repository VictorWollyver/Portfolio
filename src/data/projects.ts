export type Project = {
	name: string;
	type: string;
	description: string;
	technologies: string[];
	/* Sem link, a linha aparece sem seta e não é clicável. */
	url?: string;
};

export const projects: Project[] = [
	{
		name: "Largeee",
		type: "Pessoal",
		description: "Loja virtual de camisetas.",
		technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
		url: "https://largeee.vercel.app/",
	},
	{
		name: "ERP - RH",
		type: "Profissional",
		description: "Sistema web para gestão de RH.",
		technologies: ["Next.js", "Node.js", "SQL", "Google Maps API"],
	},
	{
		name: "Fight",
		type: "Pessoal",
		description: "Aplicação web em tempo real.",
		technologies: ["Next.js", "Node.js", "Socket.io"],
	},
	{
		name: "Dogs",
		type: "Curso",
		description: "Aplicação web para praticar React.",
		technologies: ["React", "Styled Components"],
	},
];
