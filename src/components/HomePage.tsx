import { RESUME_URL } from "@/data/site";
import type { CSSProperties } from "react";
import Eyebrow from "./Eyebrow";
import Icon from "./Icon";
import MeasureLine from "./MeasureLine";

const stats = [
	{ value: "3+", unit: "anos", text: "de experiência profissional" },
	{ value: "6", unit: "anos", text: "de formação na área" },
	{ value: "12+", unit: "", text: "certificações na área" },
];

const order = (i: number) => ({ "--i": i }) as CSSProperties;

const HomeSection = () => {
	return (
		<section className="container-ds flex flex-col gap-10 pt-12 pb-16 md:gap-14 md:py-24">
			<h1
				aria-label="Victor Wollyver, desenvolvedor full stack"
				className="flex flex-col gap-2 font-display text-[clamp(40px,12.8vw,148px)] font-medium uppercase leading-[0.95] tracking-[0.01em]"
			>
				<span className="flex items-center gap-3 md:gap-8">
					Victor
					<MeasureLine label="Desenvolvedor" onLoad />
				</span>
				<span className="flex items-center gap-3 md:gap-8">
					<MeasureLine label="Full stack" onLoad alignEnd />
					Wollyver
				</span>
			</h1>

			<div
				className="rise flex flex-wrap items-end justify-between gap-x-12 gap-y-8"
				style={order(1)}
			>
				<p className="max-w-[600px] font-display text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-balance md:text-4xl">
					Solucionando problemas da vida real através da{" "}
					<span className="text-primary-text">tecnologia</span>.
				</p>
				<div className="flex flex-wrap gap-3">
					<a href="#experiencia" className="btn btn-primary">
						Ver experiência
						<Icon name="arrow" />
					</a>
					<a
						href={RESUME_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="btn"
					>
						Ver currículo
						<Icon name="download" />
					</a>
				</div>
			</div>

			<div
				className="rise grid grid-cols-2 gap-x-6 border-y border-line-strong py-2 lg:grid-cols-4 lg:gap-x-0 lg:py-0"
				style={order(2)}
			>
				{stats.map(({ value, unit, text }) => (
					<div
						key={text}
						className="flex flex-col gap-1.5 py-4 lg:border-l lg:border-line-strong lg:px-7 lg:py-6 lg:first:border-l-0 lg:first:pl-0"
					>
						<p className="flex items-baseline gap-2">
							<span className="font-display text-[44px] font-semibold leading-none">
								{value}
							</span>
							{unit && <span className="label text-primary-text">{unit}</span>}
						</p>
						<p className="text-[15px] text-muted">{text}</p>
					</div>
				))}
				<div className="flex flex-col justify-center gap-2 py-4 lg:border-l lg:border-line-strong lg:py-6 lg:pl-7">
					<Eyebrow>Hoje</Eyebrow>
					<p className="text-[15px] text-muted">
						Desenvolvedor pleno na Octalink Tecnologia
					</p>
				</div>
			</div>
		</section>
	);
};

export default HomeSection;
