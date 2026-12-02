import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import EventCard from './EventCard.svelte';
import { events } from '#lib/data/events.js';

describe('EventCard', () => {
	const event = events[0];

	it('renders title, details, and a safe external link', async () => {
		await render(EventCard, { event, locale: 'en' });
		await expect.element(page.getByRole('heading', { level: 3 })).toHaveTextContent(event.title);
		await expect.element(page.getByText(event.description.en)).toBeInTheDocument();
		const link = page.getByRole('link');
		await expect.element(link).toHaveAttribute('href', event.source);
		await expect.element(link).toHaveAttribute('rel', 'noopener noreferrer');
	});

	it('shows Spanish content for the es locale', async () => {
		await render(EventCard, { event, locale: 'es' });
		await expect.element(page.getByText(event.description.es)).toBeInTheDocument();
	});
});
