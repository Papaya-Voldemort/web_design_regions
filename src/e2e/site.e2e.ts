import { expect, test, type Page } from '@playwright/test';

function trackConsole(page: Page) {
	const problems: string[] = [];
	page.on('console', (msg) => {
		if (msg.type() === 'error' || msg.type() === 'warning') problems.push(msg.text());
	});
	page.on('pageerror', (err) => problems.push(err.message));
	return problems;
}

test('home lists events with no console errors or warnings', async ({ page }) => {
	const problems = trackConsole(page);
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.locator('#events article')).toHaveCount(6);
	await page.goto('/about');
	await expect(page.getByRole('img', { name: /Research/ })).toBeVisible();
	expect(problems).toEqual([]);
});

test('search and category filter narrow results', async ({ page }) => {
	await page.goto('/');
	await page.getByLabel('Search events').fill('parade');
	await expect(page.locator('#events article')).toHaveCount(1);
	await expect(page.getByRole('heading', { name: 'Fiesta Days Grand Parade' })).toBeVisible();

	await page.getByLabel('Search events').fill('');
	await page.locator('label.chip', { hasText: 'Library' }).click();
	await expect(page.locator('#events article')).toHaveCount(1);

	await page.getByLabel('Search events').fill('zzzz');
	await expect(page.getByText(/No events match/)).toBeVisible();
	await page.getByRole('button', { name: 'Show all events' }).click();
	await expect(page.locator('#events article')).toHaveCount(6);
	await expect(page.getByLabel('Search events')).toHaveValue('');
});

test('switches to Spanish and keeps event names verbatim', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Español' }).click();
	await expect(page).toHaveURL(/\/es/);
	await expect(page.locator('html')).toHaveAttribute('lang', 'es');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Descubre lo que pasa en Spanish Fork'
	);
	await expect(page.getByRole('heading', { name: 'Fiesta Days', exact: true })).toBeVisible();
	await page.getByLabel('Buscar eventos').fill('desfile');
	await expect(page.locator('#events article')).toHaveCount(1);
});

test('accessibility settings apply and persist across reloads', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: 'Accessibility settings' }).click();
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	await dialog.getByRole('switch', { name: 'High contrast' }).check();
	await dialog.getByRole('switch', { name: 'Dyslexia-friendly font' }).check();
	await dialog.getByRole('button', { name: 'Close settings' }).click();

	const html = page.locator('html');
	await expect(html).toHaveClass(/a11y-contrast/);
	await expect(html).toHaveClass(/a11y-dyslexia/);
	await page.reload();
	await expect(html).toHaveClass(/a11y-contrast/);

	await page.getByRole('button', { name: 'Accessibility settings' }).click();
	await page.getByRole('button', { name: 'Reset to default' }).click();
	await expect(html).not.toHaveClass(/a11y-/);
});

test('skip link moves focus to main content', async ({ page, browserName }) => {
	test.skip(browserName === 'webkit', 'Safari does not Tab to links by default');
	await page.goto('/');
	await page.keyboard.press('Tab');
	await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
});
