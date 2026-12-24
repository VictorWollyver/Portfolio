"use client";
import { useEffect } from "react";

/* Esconde só o que ainda está abaixo da tela e mostra ao chegar lá.
   Marque um elemento com data-reveal; --i define a ordem na sequência. */
const RevealOnScroll = () => {
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const { isIntersecting, boundingClientRect, target } of entries) {
					// Também mostra o que já ficou para trás em um salto de âncora.
					if (!isIntersecting && boundingClientRect.top > 0) continue;
					target.setAttribute("data-reveal", "shown");
					observer.unobserve(target);
				}
			},
			{ rootMargin: "0px 0px -8% 0px" },
		);

		for (const element of document.querySelectorAll("[data-reveal]")) {
			if (element.getBoundingClientRect().top < innerHeight) continue;
			element.setAttribute("data-reveal", "hidden");
			observer.observe(element);
		}

		return () => {
			observer.disconnect();
			for (const element of document.querySelectorAll(
				'[data-reveal="hidden"]',
			)) {
				element.setAttribute("data-reveal", "shown");
			}
		};
	}, []);

	return null;
};

export default RevealOnScroll;
