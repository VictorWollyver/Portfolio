"use client";
import { useEffect, useRef, useState } from "react";

const DURATION = 900;

/* Linha de medida: anota a própria largura, em pixels reais.
   onLoad: desenha ao abrir a página. Sem ele, desenha ao entrar na tela. */
const MeasureLine = ({
	label,
	onLoad = false,
	alignEnd = false,
}: { label?: string; onLoad?: boolean; alignEnd?: boolean }) => {
	const ref = useRef<HTMLDivElement>(null);
	const [width, setWidth] = useState<number | null>(null);
	const [drawn, setDrawn] = useState(true);

	useEffect(() => {
		const line = ref.current;
		if (!line) return;

		const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const measure = () => setWidth(line.offsetWidth);
		let frame = 0;
		let counting = false;

		// O número acompanha o desenho da linha e termina na medida real.
		const count = () => {
			counting = true;
			const start = performance.now();
			const tick = (now: number) => {
				const progress = Math.min(Math.max((now - start) / DURATION, 0), 1);
				setWidth(Math.round(line.offsetWidth * (1 - (1 - progress) ** 3)));
				if (progress < 1) {
					frame = requestAnimationFrame(tick);
				} else {
					counting = false;
				}
			};
			frame = requestAnimationFrame(tick);
		};

		const resize = new ResizeObserver(() => {
			if (!counting) measure();
		});
		let intersection: IntersectionObserver | undefined;

		if (reduced) {
			measure();
		} else if (onLoad) {
			count();
		} else if (line.getBoundingClientRect().top > innerHeight) {
			setDrawn(false);
			// Observa o pai: a linha recolhida (scaleX 0) não tem área.
			intersection = new IntersectionObserver(([entry]) => {
				if (!entry.isIntersecting) return;
				intersection?.disconnect();
				setDrawn(true);
				count();
			});
			intersection.observe(line.parentElement as HTMLElement);
		}
		resize.observe(line);

		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			intersection?.disconnect();
		};
	}, [onLoad]);

	return (
		<div aria-hidden="true" className="min-w-0 flex-1 tracking-normal">
			<div
				className={`label flex gap-3 pb-2 text-muted ${label ? "justify-between" : ""} ${alignEnd ? "flex-row-reverse" : ""}`}
			>
				{label && (
					<span className="hidden whitespace-nowrap lg:inline">{label}</span>
				)}
				<span className="whitespace-nowrap normal-case tabular-nums">
					{width === null ? "\u00a0" : `${width} px`}
				</span>
			</div>
			<div
				ref={ref}
				data-drawn={drawn}
				className={`measure-line h-px bg-primary ${onLoad ? "measure-line-load" : ""}`}
			/>
		</div>
	);
};

export default MeasureLine;
