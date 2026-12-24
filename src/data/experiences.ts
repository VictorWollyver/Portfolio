import type { IconName } from "@/components/Icon";

export type Experience = {
	company: string;
	role: string;
	period: string;
	description: string;
	/* Promoções dentro da empresa, da mais antiga para a atual. */
	path?: { role: string; since: string }[];
	highlights: { icon: IconName; title: string; text: string }[];
};

/* Da mais recente para a mais antiga. */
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
				text: "Integração bancária para emitir boletos pelo ERP, com a TecnoSpeed.",
			},
			{
				icon: "bank",
				title: "Open Finance",
				text: "Integração do ERP com contas bancárias via Open Finance.",
			},
			{
				icon: "mail",
				title: "E-mail dentro do ERP",
				text: "Cada usuário configura o próprio e-mail e envia pela plataforma, com registro auditável. Feito com Amazon SES.",
			},
			{
				icon: "ledger",
				title: "Financeiro e contábil",
				text: "Novas funcionalidades nos módulos centrais do sistema.",
			},
			{
				icon: "server",
				title: "AWS",
				text: "Uso de serviços da AWS no dia a dia do produto.",
			},
			{
				icon: "flow",
				title: "Automação",
				text: "Fluxos automatizados com n8n.",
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
