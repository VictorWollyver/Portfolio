/* Nome em Literata com o ponto quadrado desenhado (0,17 da fonte). */
const Wordmark = ({ children }: { children: string }) => (
	<span className="inline-flex items-baseline font-display text-[28px] font-semibold leading-none tracking-[-0.02em]">
		{children}
		<span
			aria-hidden="true"
			className="ml-[0.06em] size-[0.17em] bg-primary"
		/>
	</span>
);

export default Wordmark;
