import type { IconName } from "@/components/Icon";

export type Experience = {
	company: string;
	role: string;
	period: string;
	description: string;
	path?: { role: string; since: string }[];
	highlights: { icon: IconName; title: string; text: string }[];
};

export const experiences: Experience[] = [
	{
		company: "Octalink Tecnologia",
		role: "Analista de desenvolvimento pleno 2",
		period: "Jun 2025 – atual",
		description:
			"Desenvolvimento de um sistema ERP com foco em financeiro e contábil, de novas funcionalidades a integrações com bancos e serviços externos.",
		path: [
			{ role: "Júnior", since: "Jun 2025" },
			{ role: "Pleno 1", since: "Out 2025" },
			{ role: "Pleno 2", since: "Abr 2026" },
		],
		highlights: [
			{
				icon: "barcode",
				title: "Emissão de boletos",
				text: "Integração bancária para emitir boletos direto pelo ERP.",
			},
			{
				icon: "bank",
				title: "Open Finance",
				text: "Conexão das contas bancárias com o ERP via Open Finance.",
			},
			{
				icon: "ledger",
				title: "Financeiro e contábil",
				text: "Novas funcionalidades nos módulos centrais do sistema.",
			},
			{
				icon: "spark",
				title: "IA no dia a dia",
				text: "Criação de agentes e servidores MCP, e uso de IA em todo o fluxo de desenvolvimento.",
			},
			{
				icon: "flow",
				title: "Automação",
				text: "Fluxos automatizados com n8n.",
			},
			{
				icon: "server",
				title: "Serviços AWS",
				text: "Integração com serviços da AWS, como o Amazon SES para envio de e-mails.",
			},
		],
	},
	{
		company: "DBS System",
		role: "Desenvolvedor web",
		period: "Ago 2023 – mar 2025",
		description:
			"Desenvolvimento full stack de sistemas web ERP para gestão empresarial, do levantamento de requisitos ao suporte.",
		highlights: [
			{
				icon: "code",
				title: "De ponta a ponta",
				text: "Front-end, back-end e banco de dados.",
			},
			{
				icon: "chat",
				title: "Perto do cliente",
				text: "Visitas para levantar requisitos e apresentar novidades.",
			},
			{
				icon: "server",
				title: "Infraestrutura",
				text: "Servidores VPS e deploy das aplicações.",
			},
			{
				icon: "book",
				title: "Manuais e suporte",
				text: "Documentação para usuários e correções em produção.",
			},
		],
	},
];
