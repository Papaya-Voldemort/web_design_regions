<script lang="ts">
	import '@fontsource-variable/inter';
	import '@fontsource/poppins/600.css';
	import '@fontsource/poppins/700.css';
	import '@fontsource/opendyslexic';
	import '../app.css';
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { getLocale, locales, localizeHref } from '#lib/paraglide/runtime.js';
	import { m } from '#lib/paraglide/messages.js';
	import favicon from '#lib/assets/favicon.svg';
	import SettingsPanel from '#lib/components/SettingsPanel.svelte';
	import { a11y } from '#lib/a11y.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => a11y.load());

	const langNames: Record<string, string> = { en: 'English', es: 'Español' };
	const href = (p: string) => resolve(localizeHref(p) as Path);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{m.site_name()}</title>
</svelte:head>

<a class="skip" href="#main">{m.skip_link()}</a>

<header>
	<div class="container bar">
		<a class="brand" href={href('/')}>
			<span class="logo" aria-hidden="true">SF</span>
			{m.site_name()}
		</a>
		<nav aria-label={m.nav_main()}>
			<a href={href('/#events')}>{m.nav_events()}</a>
			<a
				href={href('/about')}
				aria-current={page.url.pathname.endsWith('/about') ? 'page' : undefined}
			>
				{m.nav_about()}
			</a>
		</nav>
		<div class="tools">
			<nav class="langs" aria-label={m.lang_label()}>
				{#each locales as locale (locale)}
					<a
						href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}
						hreflang={locale}
						lang={locale}
						data-sveltekit-reload
						aria-current={getLocale() === locale ? 'true' : undefined}
					>
						{langNames[locale]}
					</a>
				{/each}
			</nav>
			<SettingsPanel />
		</div>
	</div>
</header>

<main id="main" tabindex="-1">
	{@render children()}
</main>

<footer>
	<div class="container">
		<p>{m.footer_note()}</p>
		<p>{m.footer_made()}</p>
	</div>
</footer>

<style>
	.skip {
		position: absolute;
		left: 1rem;
		top: -100px;
		z-index: 10;
		background: var(--primary);
		color: var(--primary-ink);
		padding: 0.75rem 1rem;
		border-radius: 8px;
	}
	.skip:focus {
		top: 1rem;
	}
	header {
		position: sticky;
		top: 0;
		z-index: 5;
		background: var(--bg);
		border-bottom: 1px solid var(--border);
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.5rem;
		padding-block: 0.75rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font: 700 1.15em var(--font-head);
		color: var(--text);
		text-decoration: none;
	}
	.logo {
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 10px;
		background: var(--primary);
		color: var(--primary-ink);
		font-size: 0.85em;
	}
	nav {
		display: flex;
		gap: 0.25rem;
	}
	nav a {
		padding: 0.6rem 0.75rem;
		border-radius: 8px;
		color: var(--text);
		font-weight: 600;
		text-decoration: none;
	}
	nav a:hover,
	nav a[aria-current] {
		background: var(--surface);
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		margin-left: auto;
	}
	main {
		min-height: 70vh;
	}
	main:focus {
		outline: none;
	}
	footer {
		margin-top: 4rem;
		padding-block: 2rem;
		background: var(--surface);
		border-top: 1px solid var(--border);
		color: var(--muted);
		font-size: 0.9em;
	}
</style>
