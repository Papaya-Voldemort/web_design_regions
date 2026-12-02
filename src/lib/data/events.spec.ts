import { describe, expect, it } from 'vitest';
import { events, filterEvents, normalize } from './events.js';

describe('normalize', () => {
	it('lowercases and strips accents', () => {
		expect(normalize('  Niños ÁRBOL ')).toBe('ninos arbol');
	});
});

describe('filterEvents', () => {
	it('returns everything for an empty query and "all"', () => {
		expect(filterEvents(events, '', 'all', 'en')).toHaveLength(events.length);
	});
	it('matches by title, case-insensitively', () => {
		const r = filterEvents(events, 'PARADE', 'all', 'en');
		expect(r.map((e) => e.id)).toContain('grand-parade');
	});
	it('searches Spanish descriptions in the es locale, ignoring accents', () => {
		expect(filterEvents(events, 'desfile', 'all', 'es').map((e) => e.id)).toEqual(['grand-parade']);
		expect(filterEvents(events, 'ninos', 'all', 'es').map((e) => e.id)).toContain(
			'children-library'
		);
	});
	it('filters by category', () => {
		const r = filterEvents(events, '', 'library', 'en');
		expect(r.every((e) => e.categories.includes('library'))).toBe(true);
		expect(r.length).toBeGreaterThan(0);
	});
	it('requires every word to match', () => {
		expect(filterEvents(events, 'parade library', 'all', 'en')).toHaveLength(0);
	});
	it('returns nothing for gibberish', () => {
		expect(filterEvents(events, 'zzzqqq', 'all', 'en')).toEqual([]);
	});
});

describe('event data', () => {
	it('has unique ids, https sources, and both languages', () => {
		expect(new Set(events.map((e) => e.id)).size).toBe(events.length);
		for (const e of events) {
			expect(e.source).toMatch(/^https:\/\//);
			expect(e.description.en && e.description.es).toBeTruthy();
			expect(e.when.en && e.when.es).toBeTruthy();
		}
	});
});
