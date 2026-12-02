<script lang="ts">
	import '@fontsource-variable/inter';
	import '@fontsource-variable/fraunces/opsz.css';
	import '@fontsource-variable/fraunces/opsz-italic.css';
	import '@fontsource/opendyslexic';
	import '../app.css';
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { getLocale, locales, localizeHref } from '#lib/paraglide/runtime.js';
	import { m } from '#lib/paraglide/messages.js';
	import favicon from '#lib/assets/favicon.svg';
	import LogoMark from '#lib/components/LogoMark.svelte';
	import Ridges from '#lib/components/Ridges.svelte';
	import SettingsPanel from '#lib/components/SettingsPanel.svelte';
	import { a11y } from '#lib/a11y.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => a11y.load());

	const langNames: Record<string, string> = { en: 'English', es: 'Español' };
	const href = (p: string) => resolve(localizeHref(p) as Path);
	const onAbout = $derived(page.url.pathname.endsWith('/about'));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{m.site_name()}</title>
</svelte:head>

<a class="skip" href="#main">{m.skip_link()}</a>

<header class="site-header">
	<div class="container bar">
		<a class="brand" href={href('/')}>
			<LogoMark />
			<span>{m.site_name()}</span>
		</a>
		<nav class="main-nav" aria-label={m.nav_main()}>
			<a href={href('/#events')}>{m.nav_events()}</a>
			<a href={href('/about')} aria-current={onAbout ? 'page' : undefined}>{m.nav_about()}</a>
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
						<span class="long">{langNames[locale]}</span>
						<span class="short" aria-hidden="true">{locale.toUpperCase()}</span>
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

<footer class="site-footer">
	<Ridges variant="footer" />
	<div class="foot">
		<div class="container foot-grid">
			<div class="foot-about">
				<a class="brand" href={href('/')}>
					<LogoMark />
					<span>{m.site_name()}</span>
				</a>
				<p>{m.footer_note()}</p>
			</div>
			<nav class="foot-nav" aria-label={m.nav_footer()}>
				<a href={href('/#events')}>{m.nav_events()}</a>
				<a href={href('/about')}>{m.nav_about()}</a>
			</nav>
		</div>
		<div class="container foot-base">
			<p>{m.footer_made()}</p>
		</div>
	</div>
</footer>

<style>
	.skip {
		position: absolute;
		left: 1rem;
		top: -100px;
		z-index: 20;
		background: var(--text);
		color: var(--bg);
		padding: 0.75rem 1.1rem;
		border-radius: var(--radius-sm);
		font-weight: 650;
	}
	.skip:focus {
		top: 1rem;
	}

	/* Header */
	.site-header {
		position: relative;
		z-index: 10;
		background: color-mix(in srgb, var(--bg) 90%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border);
	}
	@media (min-width: 761px) {
		.site-header {
			position: sticky;
			top: 0;
		}
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 2rem;
		min-height: 4.5rem;
		padding-block: 0.6rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		min-width: 0;
		font: 700 1.2em/1.1 var(--font-head);
		letter-spacing: var(--head-tracking);
		color: var(--text);
		text-decoration: none;
	}
	.main-nav {
		display: flex;
		gap: 0.25rem;
	}
	.main-nav a {
		position: relative;
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding-inline: 0.8rem;
		border-radius: var(--radius-sm);
		color: var(--text);
		font-weight: 600;
		text-decoration: none;
	}
	.main-nav a::after {
		content: '';
		position: absolute;
		left: 0.8rem;
		right: 0.8rem;
		bottom: 6px;
		height: 3px;
		border-radius: 3px;
		background: var(--mustard);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.2s ease;
	}
	.main-nav a:hover::after,
	.main-nav a[aria-current]::after {
		transform: scaleX(1);
	}
	.tools {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin-left: auto;
	}
	.langs {
		display: flex;
		padding: 2px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: var(--sand);
	}
	.langs a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding-inline: 0.9rem;
		border-radius: 999px;
		color: var(--text);
		font-weight: 600;
		font-size: 0.92em;
		text-decoration: none;
	}
	.langs a:hover {
		text-decoration: underline;
	}
	.langs a[aria-current] {
		background: var(--text);
		color: var(--bg);
	}
	.short {
		display: none;
	}

	@media (max-width: 1023px) {
		.bar {
			column-gap: 1.25rem;
		}
		.long {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
		.short {
			display: inline;
		}
		.langs a {
			padding-inline: 0.7rem;
		}
	}
	@media (max-width: 760px) {
		.bar {
			gap: 0.25rem 0.75rem;
			padding-block: 0.6rem 0;
		}
		.brand {
			flex: 1;
			font-size: 1.05em;
		}
		.main-nav {
			order: 3;
			flex-basis: 100%;
			margin-inline: -0.8rem;
		}
	}

	main {
		display: block;
		min-height: 70vh;
	}
	main:focus {
		outline: none;
	}

	/* Footer */
	.site-footer {
		margin-top: clamp(4rem, 8vw, 7rem);
	}
	.foot {
		background: var(--pine);
		color: var(--on-pine-muted);
		padding-block: 1rem 2rem;
	}
	.foot-grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 2rem 4rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid color-mix(in srgb, var(--on-pine) 18%, transparent);
	}
	.foot-about {
		max-width: 52ch;
	}
	.foot .brand {
		color: var(--on-pine);
		margin-bottom: 1rem;
	}
	.foot p {
		margin: 0;
	}
	.foot-nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		align-items: flex-start;
	}
	.foot-nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--on-pine);
		font-weight: 600;
	}
	.foot-nav a:hover {
		color: var(--mustard);
	}
	.foot-base {
		padding-top: 1.25rem;
		font-size: 0.875em;
	}
	.foot :focus-visible {
		outline-color: #7fb0ff;
	}
	:global(:root.a11y-contrast) .foot :focus-visible {
		outline-color: var(--focus);
	}
</style>
