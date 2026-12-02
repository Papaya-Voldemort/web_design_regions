<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import EventCard from '#lib/components/EventCard.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Ridges from '#lib/components/Ridges.svelte';
	import { categoryIcon, categoryLabel, type Filter } from '#lib/categories.js';
	import { categories, events, filterEvents } from '#lib/data/events.js';

	const locale = getLocale();
	let query = $state('');
	let category = $state<Filter>('all');
	const results = $derived(filterEvents(events, query, category, locale));
	const filters: Filter[] = ['all', ...categories];

	// The town name is the same in both languages, so it can be picked out and set in italics.
	const place = 'Spanish Fork';
	const titleParts = m.hero_title().split(place);

	const featured = events.find((e) => e.id === 'fiesta-days') ?? events[0];

	// Pennants hanging from a string that sags along a quadratic curve.
	const pennantColors = ['var(--mustard)', '#fbf6ee', '#93ab92', '#9cbbe0'];
	const pennants = Array.from({ length: 11 }, (_, i) => {
		const x = 18 + i * 26.4;
		const t = x / 300;
		const y = 4 + 64 * t * (1 - t);
		return { points: `${x - 10},${y} ${x + 10},${y} ${x},${y + 20}`, fill: pennantColors[i % 4] };
	});

	function resetFilters() {
		query = '';
		category = 'all';
	}
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- external source link in the poster -->
<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="eyebrow"><Icon name="pin" size="1.15em" />{m.hero_eyebrow()}</p>
			<h1>
				{#if titleParts.length === 2}
					{titleParts[0]}<em>{place}</em>{titleParts[1]}
				{:else}
					{m.hero_title()}
				{/if}
			</h1>
			<p class="lede">{m.hero_sub()}</p>
			<div class="cta">
				<a class="btn" href="#events">{m.hero_cta()} <Icon name="arrow-down" /></a>
				<a class="btn ghost" href={resolve(localizeHref('/about') as Path)}>{m.nav_about()}</a>
			</div>
		</div>

		<div class="poster-wrap">
			<aside class="poster" aria-labelledby="featured-title">
				<svg class="bunting" viewBox="0 0 300 48" aria-hidden="true" focusable="false">
					<path d="M0 4Q150 36 300 4" fill="none" stroke="currentColor" stroke-opacity="0.6" />
					{#each pennants as p (p.points)}<polygon points={p.points} fill={p.fill} />{/each}
				</svg>
				<div class="poster-body">
					<p class="kicker">{m.featured_label()}</p>
					<p class="poster-title" id="featured-title">{featured.title}</p>
					<p class="poster-when">
						<Icon name="calendar" size="1.1em" />
						{featured.when[locale]}
					</p>
					<p class="poster-desc">{featured.description[locale]}</p>
					<a
						class="poster-link"
						href={featured.source}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={m.source_aria({ title: featured.title })}
					>
						{m.source()}
						<Icon name="external" size="1.05em" />
					</a>
				</div>
			</aside>
		</div>
	</div>
	<Ridges />
</section>

<section id="events" class="events" aria-labelledby="events-title">
	<div class="container">
		<div class="panel">
			<div class="panel-head">
				<h2 id="events-title">{m.nav_events()}</h2>
				<p class="count" role="status">{m.results_count({ count: results.length })}</p>
			</div>
			<div class="controls">
				<div class="search">
					<label for="search">{m.search_label()}</label>
					<div class="field">
						<Icon name="search" />
						<input
							id="search"
							type="search"
							bind:value={query}
							placeholder={m.search_placeholder()}
							autocomplete="off"
							enterkeyhint="search"
						/>
					</div>
				</div>
				<fieldset>
					<legend>{m.filter_label()}</legend>
					<div class="chips">
						{#each filters as c (c)}
							<label class="chip">
								<input type="radio" name="category" value={c} bind:group={category} />
								<span><Icon name={categoryIcon[c]} size="1.1em" />{categoryLabel[c]()}</span>
							</label>
						{/each}
					</div>
				</fieldset>
			</div>
		</div>

		{#if results.length}
			<ul class="grid">
				{#each results as event (event.id)}
					<li><EventCard {event} {locale} /></li>
				{/each}
			</ul>
		{:else}
			<div class="empty">
				<span class="empty-icon"><Icon name="search" size="1.6em" /></span>
				<p>{m.no_results()}</p>
				<button class="btn ghost" type="button" onclick={resetFilters}>{m.reset_filters()}</button>
			</div>
		{/if}
	</div>
</section>

<style>
	/* Hero */
	.hero {
		background: var(--sand);
		padding-top: clamp(2.5rem, 7vw, 5.5rem);
		overflow-x: clip;
	}
	.hero-grid {
		padding-bottom: clamp(1.5rem, 4vw, 3rem);
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
		gap: clamp(2rem, 5vw, 5rem);
		align-items: center;
	}
	.hero-copy > :global(*) {
		animation: rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both;
	}
	.hero-copy > :global(:nth-child(2)) {
		animation-delay: 60ms;
	}
	.hero-copy > :global(:nth-child(3)) {
		animation-delay: 120ms;
	}
	.hero-copy > :global(:nth-child(4)) {
		animation-delay: 180ms;
	}
	h1 {
		font-size: clamp(2.3em, 1em + 3.6vw, 4.3em);
		font-weight: 600;
		line-height: 1.02;
		margin-bottom: 1.25rem;
		max-width: 14ch;
	}
	h1 em {
		font-style: italic;
		font-weight: 500;
		color: var(--primary);
	}
	.cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	/* Featured event, styled as a festival poster on a tilted sheet. */
	.poster-wrap {
		position: relative;
		isolation: isolate;
		margin-right: 0.75rem;
		animation: rise 0.7s 0.15s cubic-bezier(0.2, 0.7, 0.2, 1) both;
	}
	.poster-wrap::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		border-radius: 28px;
		background: var(--ridge-mid);
		transform: rotate(4deg);
	}
	.poster {
		position: relative;
		overflow: hidden;
		color: var(--poster-ink);
		background: var(--poster-bg);
		border-radius: 28px;
		box-shadow: var(--shadow-lg);
	}
	.poster::after {
		content: '';
		position: absolute;
		right: -70px;
		bottom: -70px;
		width: 220px;
		height: 220px;
		border-radius: 50%;
		background: var(--mustard);
		opacity: 0.9;
	}
	:global(:root.a11y-contrast) .poster {
		border: 2px solid var(--primary);
	}
	:global(:root.a11y-contrast) .poster::after {
		opacity: 0.25;
	}
	.bunting {
		display: block;
		width: 100%;
		height: auto;
	}
	.poster-body {
		position: relative;
		z-index: 1;
		padding: 0.5rem clamp(1.5rem, 3vw, 2.25rem) clamp(1.5rem, 3vw, 2.25rem);
	}
	.poster p {
		margin: 0;
	}
	.kicker {
		font-size: 0.75em;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		opacity: 0.9;
	}
	.poster .poster-title {
		margin: 0.25rem 0 0.75rem;
		font: italic 600 clamp(2.4em, 1em + 3vw, 3.4em) / 1 var(--font-head);
		letter-spacing: var(--head-tracking);
	}
	.poster-when {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.3rem 0.8rem;
		border-radius: 999px;
		background: rgb(255 255 255 / 0.16);
		font-weight: 650;
		font-size: 0.92em;
	}
	:global(:root.a11y-contrast) .poster-when {
		background: none;
		border: 1px solid currentColor;
	}
	.poster .poster-desc {
		margin-block: 1rem 1.25rem;
		max-width: 34ch;
		line-height: 1.5;
	}
	.poster-link {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 44px;
		color: inherit;
		font-weight: 650;
		text-decoration: underline;
		text-decoration-thickness: 2px;
	}
	.poster :focus-visible {
		outline-color: currentColor;
	}

	@media (max-width: 860px) {
		.hero-grid {
			grid-template-columns: 1fr;
		}
		.poster-wrap {
			max-width: 440px;
		}
	}
	@media (max-width: 640px) {
		/* The featured event is also in the list, so skip it to bring events closer on phones. */
		.poster-wrap {
			display: none;
		}
	}

	/* Events */
	.events {
		position: relative;
		margin-top: calc(-1 * clamp(1.25rem, 3vw, 2.75rem));
		scroll-margin-top: 1rem;
	}
	@media (min-width: 761px) {
		.events {
			scroll-margin-top: 6rem;
		}
	}
	.panel {
		padding: clamp(1.25rem, 3vw, 2rem);
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: 24px;
		box-shadow: var(--shadow-lg);
	}
	.panel-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 1rem;
		margin-bottom: 1.25rem;
	}
	h2 {
		font-size: clamp(1.7em, 1em + 1.5vw, 2.2em);
		margin: 0;
	}
	.count {
		margin: 0;
		padding: 0.25rem 0.85rem;
		border-radius: 999px;
		background: var(--sand);
		border: 1px solid var(--border);
		color: var(--muted);
		font-size: 0.9em;
		font-weight: 600;
	}
	.controls {
		display: grid;
		gap: 1.25rem 2rem;
	}
	@media (min-width: 1000px) {
		.controls {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: end;
		}
	}
	legend {
		float: left;
		width: 100%;
	}
	.chips {
		clear: both;
	}
	.search label,
	legend {
		display: block;
		margin-bottom: 0.5rem;
		padding: 0;
		font-size: 0.8em;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.field {
		position: relative;
		display: flex;
		align-items: center;
	}
	.field :global(.icon) {
		position: absolute;
		left: 1rem;
		color: var(--muted);
		pointer-events: none;
	}
	input[type='search'] {
		width: 100%;
		min-height: 50px;
		padding: 0.6rem 1rem 0.6rem 3rem;
		font: inherit;
		color: var(--text);
		background: var(--bg);
		border: 2px solid var(--border-strong);
		border-radius: 999px;
		transition:
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}
	input[type='search']::placeholder {
		color: var(--muted);
		opacity: 1;
	}
	input[type='search']:hover {
		border-color: var(--text);
	}
	input[type='search']:focus {
		border-color: var(--primary);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary) 18%, transparent);
	}
	fieldset {
		border: 0;
		padding: 0;
		margin: 0;
		min-width: 0;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.chip {
		position: relative;
	}
	.chip input {
		position: absolute;
		opacity: 0;
		inset: 0;
		margin: 0;
		pointer-events: none;
	}
	.chip span {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 50px;
		padding: 0.5rem 1.05rem 0.5rem 0.9rem;
		border: 2px solid var(--border);
		border-radius: 999px;
		background: var(--card);
		font-weight: 600;
		cursor: pointer;
		transition:
			border-color 0.15s ease,
			background-color 0.15s ease,
			color 0.15s ease;
	}
	.chip span:hover {
		border-color: var(--text);
	}
	.chip input:checked + span {
		background: var(--text);
		border-color: var(--text);
		color: var(--bg);
	}
	.chip input:focus-visible + span {
		outline: 3px solid var(--focus);
		outline-offset: 3px;
	}

	.grid {
		list-style: none;
		padding: 0;
		margin: 2rem 0 0;
		display: grid;
		gap: 1.5rem;
		grid-template-columns: repeat(auto-fill, minmax(min(330px, 100%), 1fr));
	}
	.grid li {
		animation: rise 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both;
	}

	.empty {
		display: grid;
		justify-items: center;
		gap: 0.75rem;
		margin-top: 2rem;
		padding: clamp(2rem, 5vw, 3.5rem) 1.5rem;
		text-align: center;
		border: 2px dashed var(--border-strong);
		border-radius: var(--radius);
	}
	.empty-icon {
		display: grid;
		place-items: center;
		width: 3.5rem;
		height: 3.5rem;
		border-radius: 50%;
		background: var(--sand);
		color: var(--muted);
	}
	.empty p {
		margin: 0 0 0.5rem;
		max-width: 40ch;
		color: var(--muted);
	}
</style>
