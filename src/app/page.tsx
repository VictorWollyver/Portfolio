import ContactPage from "@/components/ContactPage";
import ExperiencesPage from "@/components/ExperiencesPage";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeSection from "@/components/HomePage";
import ProjectsPage from "@/components/ProjectsPage";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
	GITHUB_URL,
	LINKEDIN_URL,
	SITE_DESCRIPTION,
	SITE_NAME,
	SITE_TITLE,
	SITE_URL,
} from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: SITE_TITLE,
	description: SITE_DESCRIPTION,
	alternates: { canonical: "/" },
	authors: [{ name: SITE_NAME, url: SITE_URL }],
	openGraph: {
		url: "/",
		type: "website",
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		siteName: SITE_NAME,
		locale: "pt_BR",
	},
	twitter: { card: "summary_large_image" },
};

const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#website`,
			url: SITE_URL,
			name: SITE_NAME,
			inLanguage: "pt-BR",
		},
		{
			"@type": "ProfilePage",
			"@id": `${SITE_URL}/#page`,
			url: SITE_URL,
			name: SITE_TITLE,
			inLanguage: "pt-BR",
			isPartOf: { "@id": `${SITE_URL}/#website` },
			mainEntity: {
				"@type": "Person",
				"@id": `${SITE_URL}/#person`,
				name: SITE_NAME,
				url: SITE_URL,
				jobTitle: "Desenvolvedor Full Stack",
				worksFor: { "@type": "Organization", name: "Octalink Tecnologia" },
				knowsAbout: [
					"Desenvolvimento web",
					"Sistemas ERP",
					"Open Finance",
					"Inteligência artificial",
					"AWS",
					"n8n",
					"React",
					"Next.js",
					"Node.js",
				],
				sameAs: [LINKEDIN_URL, GITHUB_URL],
			},
		},
	],
};

const PortfolioPage = () => {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
			/>
			<Header />
			<main>
				<HomeSection />
				<ExperiencesPage />
				<ProjectsPage />
				<ContactPage />
			</main>
			<Footer />
			<RevealOnScroll />
		</>
	);
};

export default PortfolioPage;
