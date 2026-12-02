import { describe, expect, it } from 'vitest';
import { defaults, parseSettings, settingsClasses } from './settings.js';

describe('parseSettings', () => {
	it('falls back to defaults for missing or broken data', () => {
		expect(parseSettings(null)).toEqual(defaults);
		expect(parseSettings('{not json')).toEqual(defaults);
		expect(parseSettings('null')).toEqual(defaults);
	});
	it('keeps only known boolean keys', () => {
		expect(parseSettings('{"contrast":true,"large":"yes","evil":true}')).toEqual({
			...defaults,
			contrast: true
		});
	});
});

describe('settingsClasses', () => {
	it('maps enabled settings to class names', () => {
		expect(settingsClasses({ ...defaults, dyslexia: true, large: true })).toEqual([
			'a11y-large',
			'a11y-dyslexia'
		]);
	});
});

describe('message catalogs', async () => {
	const en = (await import('../../messages/en.json')).default as Record<string, string>;
	const es = (await import('../../messages/es.json')).default as Record<string, string>;
	it('Spanish has every English key, none empty', () => {
		expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
		for (const v of Object.values(es)) expect(v.trim()).not.toBe('');
	});
});
