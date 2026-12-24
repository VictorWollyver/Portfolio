"use client";
import { REVEAL_ROOT_MARGIN } from "@/data/motion";
import { useEffect } from "react";

// O estado escondido é aplicado aqui, e não no CSS, para que o conteúdo apareça
// mesmo sem JavaScript.
const RevealOnScroll = () => {
	useEffect(() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const { isIntersecting, boundingClientRect, target } of entries) {
					// Um salto de âncora pula elementos sem cruzá-los; sem isso, ficariam invisíveis.
					if (!isIntersecting && boundingClientRect.top > 0) continue;
					target.setAttribute("data-reveal", "shown");
					observer.unobserve(target);
				}
			},
			{ rootMargin: REVEAL_ROOT_MARGIN },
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
