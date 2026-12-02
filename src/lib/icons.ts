/** A circle written as a path, so every icon is a plain list of path strings. */
const circle = (cx: number, cy: number, r: number) =>
	`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** Line icons on a 24×24 grid, drawn with a 2px round stroke. */
export const icons = {
	search: [circle(11, 11, 7), 'M21 21l-4.35-4.35'],
	calendar: [
		'M8 2v4',
		'M16 2v4',
		'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
		'M3 10h18'
	],
	pin: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z', circle(12, 10, 3)],
	external: ['M7 17 17 7', 'M8 7h9v9'],
	'arrow-down': ['M12 5v14', 'm19 12-7 7-7-7'],
	'arrow-right': ['M5 12h14', 'm12 5 7 7-7 7'],
	accessibility: [
		circle(12, 12, 10),
		circle(12, 7, 1),
		'M7.5 10.5 12 11.5l4.5-1',
		'M12 11.5V15l-2.5 4',
		'M12 15l2.5 4'
	],
	grid: ['M4 4h6v6H4Z', 'M14 4h6v6h-6Z', 'M4 14h6v6H4Z', 'M14 14h6v6h-6Z'],
	festival: [
		'M10 3l1.9 5.1L17 10l-5.1 1.9L10 17l-1.9-5.1L3 10l5.1-1.9Z',
		'M19 14v6',
		'M16 17h6',
		'M18 3v3',
		'M16.5 4.5h3'
	],
	library: [
		'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z',
		'M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z'
	],
	family: [
		circle(9, 7, 4),
		'M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2',
		'M16 3.13a4 4 0 0 1 0 7.75',
		'M22 21v-2a4 4 0 0 0-3-3.87'
	],
	holiday: [
		'M12 2v20',
		'M3.3 7l17.4 10',
		'M3.3 17 20.7 7',
		'M9 3.5l3 2.5 3-2.5',
		'M9 20.5l3-2.5 3 2.5'
	],
	type: ['M4 7V4h16v3', 'M9 20h6', 'M12 4v16'],
	palette: ['M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z'],
	ticket: [
		'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6Z',
		'M13 5v2',
		'M13 11v2',
		'M13 17v2'
	],
	repeat: ['M21 12a9 9 0 1 1-3-6.7L21 8', 'M21 3v5h-5']
} satisfies Record<string, string[]>;

export type IconName = keyof typeof icons;
