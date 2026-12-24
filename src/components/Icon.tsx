const paths = {
	arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
	external: <path d="M7 17L17 7M8 7h9v9" />,
	download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
	mail: (
		<>
			<rect x="3" y="5" width="18" height="14" rx="1" />
			<path d="M3 7l9 6 9-6" />
		</>
	),
	phone: (
		<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
	),
	code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
	chat: <path d="M4 5h16v11H9l-5 4z" />,
	server: (
		<>
			<rect x="4" y="4" width="16" height="7" rx="1" />
			<rect x="4" y="13" width="16" height="7" rx="1" />
			<path d="M8 7.5h.01M8 16.5h.01" />
		</>
	),
	book: (
		<>
			<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
			<path d="M5 17a3 3 0 0 1 3-3h11" />
		</>
	),
	flow: (
		<>
			<circle cx="6" cy="6" r="2" />
			<circle cx="6" cy="18" r="2" />
			<circle cx="18" cy="8" r="2" />
			<path d="M6 8v8M18 10c0 4-6 3-10 7" />
		</>
	),
	barcode: <path d="M4 5v14M8 5v14M12 5v14M15 5v14M20 5v14" />,
	bank: <path d="M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" />,
	ledger: (
		<>
			<rect x="4" y="4" width="16" height="16" rx="1" />
			<path d="M4 9h16M10 9v11" />
		</>
	),
	spark: (
		<path d="M11 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v4M17 5h4" />
	),
	check: <path d="M5 12l5 5L20 7" />,
	alert: (
		<>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v6M12 16.5h.01" />
		</>
	),
};

export type IconName = keyof typeof paths;

const Icon = ({ name, size = 18 }: { name: IconName; size?: number }) => (
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth="2"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		className="shrink-0"
	>
		{paths[name]}
	</svg>
);

export default Icon;
