/**
 * Community events for Spanish Fork, Utah.
 * Summarized from official City of Spanish Fork pages (see `source`).
 * Proper nouns and event names are kept verbatim in both languages.
 * Dates are given as the usual season; confirm exact dates on the source page each year.
 */
export type Category = 'festival' | 'library' | 'family' | 'holiday';
export type Locale = 'en' | 'es';

export interface Localized {
	en: string;
	es: string;
}

export interface CommunityEvent {
	id: string;
	title: string;
	categories: Category[];
	when: Localized;
	where: string;
	description: Localized;
	source: string;
}

export const categories: Category[] = ['festival', 'library', 'family', 'holiday'];

export const events: CommunityEvent[] = [
	{
		id: 'fiesta-days',
		title: 'Fiesta Days',
		categories: ['festival', 'family'],
		when: { en: 'July (multiple days)', es: 'Julio (varios días)' },
		where: 'Spanish Fork',
		description: {
			en: "Spanish Fork's biggest yearly celebration, with a rodeo, carnival, quilt show, 10K run, and more.",
			es: 'La celebración anual más grande de Spanish Fork, con rodeo, carnaval, exhibición de colchas, carrera de 10K y más.'
		},
		source:
			'https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/fiesta-days/'
	},
	{
		id: 'grand-parade',
		title: 'Fiesta Days Grand Parade',
		categories: ['festival', 'family'],
		when: { en: 'July, during Fiesta Days', es: 'Julio, durante Fiesta Days' },
		where: 'Spanish Fork',
		description: {
			en: 'Floats, bands, and community groups fill Main Street for the highlight of Fiesta Days.',
			es: 'Carrozas, bandas y grupos comunitarios llenan Main Street en el gran desfile de Fiesta Days.'
		},
		source: 'https://spanishfork.gov/events/fiestadays/grand_parade.php'
	},
	{
		id: 'got-talent',
		title: "Spanish Fork's Got Talent",
		categories: ['festival', 'family'],
		when: { en: 'July, during Fiesta Days', es: 'Julio, durante Fiesta Days' },
		where: 'Spanish Fork',
		description: {
			en: 'Local performers of all ages take the stage in a friendly talent show.',
			es: 'Artistas locales de todas las edades suben al escenario en un concurso de talentos amistoso.'
		},
		source:
			'https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/fiesta-days/'
	},
	{
		id: 'festival-of-lights',
		title: 'Festival of Lights',
		categories: ['holiday', 'family'],
		when: { en: 'Winter holiday season', es: 'Temporada navideña de invierno' },
		where: 'Spanish Fork',
		description: {
			en: 'A drive-through holiday light display that families visit every winter.',
			es: 'Una exhibición navideña de luces que se recorre en auto y que las familias visitan cada invierno.'
		},
		source: 'https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/'
	},
	{
		id: 'wings-and-wheels',
		title: 'Wings & Wheels',
		categories: ['festival', 'family'],
		when: { en: 'See city events calendar', es: 'Consulta el calendario de la ciudad' },
		where: 'Spanish Fork',
		description: {
			en: 'A city event celebrating aircraft and vehicles, open to the whole community.',
			es: 'Un evento de la ciudad que celebra aviones y vehículos, abierto a toda la comunidad.'
		},
		source: 'https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/'
	},
	{
		id: 'children-library',
		title: "Spanish Fork Library Children's Programs",
		categories: ['library', 'family'],
		when: { en: 'Year-round', es: 'Todo el año' },
		where: 'Spanish Fork Public Library',
		description: {
			en: 'Story times and activities for kids. Check the library calendar for this week’s schedule.',
			es: 'Horas del cuento y actividades para niños. Consulta el calendario de la biblioteca para ver el horario de esta semana.'
		},
		source: 'https://www.spanishfork.org/departments/library/children_s_library.php'
	}
];

/** Lowercase and strip accents so "niños" matches "ninos" and vice versa. */
export function normalize(text: string): string {
	return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Filter events by free-text query (title, description, when, where) and category. */
export function filterEvents(
	list: CommunityEvent[],
	query: string,
	category: Category | 'all',
	locale: Locale
): CommunityEvent[] {
	const q = normalize(query);
	return list.filter((e) => {
		if (category !== 'all' && !e.categories.includes(category)) return false;
		if (!q) return true;
		const haystack = normalize(
			[e.title, e.where, e.description[locale], e.when[locale], ...e.categories].join(' ')
		);
		return q.split(/\s+/).every((word) => haystack.includes(word));
	});
}
