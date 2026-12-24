import type { Metadata } from "next";
import "./globals.css";
import { Inter, JetBrains_Mono, Literata } from "next/font/google";

const literata = Literata({
	subsets: ["latin"],
	axes: ["opsz"],
	variable: "--font-literata",
});

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-jetbrains",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://wollyver.com.br"),
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="pt-BR"
			data-site="portfolio"
			data-theme="dark"
			className={`${literata.variable} ${inter.variable} ${jetbrains.variable}`}
		>
			<body className="antialiased">{children}</body>
		</html>
	);
}
