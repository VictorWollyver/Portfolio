import Eyebrow from "./Eyebrow";
import MeasureLine from "./MeasureLine";

const SectionTitle = ({
	eyebrow,
	title,
	description,
}: { eyebrow: string; title: string; description?: string }) => (
	<div className="flex flex-col gap-5">
		<Eyebrow>{eyebrow}</Eyebrow>
		<div className="flex items-center gap-4 md:gap-6">
			<h2 className="font-display text-[clamp(28px,9vw,64px)] font-semibold uppercase leading-none tracking-[0.06em]">
				{title}
			</h2>
			<MeasureLine />
		</div>
		{description && (
			<p className="max-w-[620px] text-lg text-pretty text-muted">
				{description}
			</p>
		)}
	</div>
);

export default SectionTitle;
