export interface A11ySettings {
	contrast: boolean;
	large: boolean;
	dyslexia: boolean;
	motion: boolean;
}

export const STORAGE_KEY = 'sfc-a11y';
export const defaults: A11ySettings = {
	contrast: false,
	large: false,
	dyslexia: false,
	motion: false
};

/** Parse stored settings safely; unknown or bad data falls back to defaults. */
export function parseSettings(raw: string | null): A11ySettings {
	if (!raw) return { ...defaults };
	try {
		const data = JSON.parse(raw) as Partial<Record<keyof A11ySettings, unknown>>;
		const out = { ...defaults };
		for (const key of Object.keys(defaults) as (keyof A11ySettings)[]) {
			if (typeof data?.[key] === 'boolean') out[key] = data[key];
		}
		return out;
	} catch {
		return { ...defaults };
	}
}

/** Class names applied to <html> for the active settings. */
export function settingsClasses(s: A11ySettings): string[] {
	return (Object.keys(s) as (keyof A11ySettings)[]).filter((k) => s[k]).map((k) => `a11y-${k}`);
}
