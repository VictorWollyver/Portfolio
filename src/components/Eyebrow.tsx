const Eyebrow = ({ children }: { children: React.ReactNode }) => (
	<p className="label flex items-center gap-2.5 text-muted">
		<span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
		{children}
	</p>
);

export default Eyebrow;
