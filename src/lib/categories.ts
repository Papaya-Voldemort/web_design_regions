import { m } from '#lib/paraglide/messages.js';
import type { Category } from '#lib/data/events.js';
import type { IconName } from '#lib/icons.js';

export type Filter = Category | 'all';

export const categoryLabel: Record<Filter, () => string> = {
	all: m.cat_all,
	festival: m.cat_festival,
	library: m.cat_library,
	family: m.cat_family,
	holiday: m.cat_holiday
};

export const categoryIcon: Record<Filter, IconName> = {
	all: 'grid',
	festival: 'festival',
	library: 'library',
	family: 'family',
	holiday: 'holiday'
};
