import { SITE_DESCRIPTION, SITE_NAME } from "@/data/site";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: SITE_NAME,
		short_name: "Wollyver",
		description: SITE_DESCRIPTION,
		lang: "pt-BR",
		start_url: "/",
		display: "browser",
		background_color: "#1e1e1d",
		theme_color: "#1e1e1d",
		icons: [
			{ src: "/icon-192.png", sizes: "192x192", type: "image/png" },
			{ src: "/icon-512.png", sizes: "512x512", type: "image/png" },
		],
	};
}
