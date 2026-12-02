const browser = typeof window !== 'undefined';
import {
	defaults,
	parseSettings,
	settingsClasses,
	STORAGE_KEY,
	type A11ySettings
} from './settings';

class A11yStore {
	value = $state<A11ySettings>({ ...defaults });

	load() {
		if (!browser) return;
		this.value = parseSettings(localStorage.getItem(STORAGE_KEY));
	}

	set(key: keyof A11ySettings, on: boolean) {
		this.value[key] = on;
		this.apply();
	}

	reset() {
		this.value = { ...defaults };
		this.apply();
	}

	apply() {
		if (!browser) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(this.value));
		const root = document.documentElement;
		for (const k of Object.keys(defaults)) root.classList.remove(`a11y-${k}`);
		root.classList.add(...settingsClasses(this.value));
	}
}

export const a11y = new A11yStore();
