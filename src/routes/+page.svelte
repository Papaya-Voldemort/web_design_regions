<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import EventCard from '#lib/components/EventCard.svelte';
	import { categories, events, filterEvents, type Category } from '#lib/data/events.js';

	const locale = getLocale();
	let query = $state('');
	let category = $state<Category | 'all'>('all');
	const results = $derived(filterEvents(events, query, category, locale));

	const catLabel: Record<Category | 'all', () => string> = {
		all: m.cat_all,
		festival: m.cat_festival,
		library: m.cat_library,
		family: m.cat_family,
		holiday: m.cat_holiday
	};
</script>

<section class="hero">
	<div class="container">
		<h1>{m.hero_title()}</h1>
		<p>{m.hero_sub()}</p>
		<a class="btn" href="#events">{m.hero_cta()}</a>
	</div>
</section>

<section id="events" class="container" aria-labelledby="events-title">
	<h2 id="events-title">{m.nav_events()}</h2>

	<div class="controls">
		<label for="search">{m.search_label()}</label>
		<input
			id="search"
			type="search"
			bind:value={query}
			placeholder={m.search_placeholder()}
			autocomplete="off"
		/>
		<fieldset>
			<legend>{m.filter_label()}</legend>
			{#each ['all', ...categories] as Array<Category | 'all'> as c (c)}
				<label class="chip">
					<input type="radio" name="category" value={c} bind:group={category} />
					<span>{catLabel[c]()}</span>
				</label>
			{/each}
		</fieldset>
	</div>

	<p class="count" role="status">{m.results_count({ count: results.length })}</p>

	{#if results.length}
		<ul class="grid">
			{#each results as event (event.id)}
				<li><EventCard {event} {locale} /></li>
			{/each}
		</ul>
	{:else}
		<p class="empty">{m.no_results()}</p>
	{/if}
</section>

<style>
	.hero {
		padding-block: clamp(3rem, 8vw, 6rem);
		background:
			radial-gradient(
				circle at 85% 20%,
				color-mix(in srgb, var(--accent) 35%, transparent),
				transparent 40%
			),
			var(--surface);
		border-bottom: 1px solid var(--border);
		margin-bottom: 3rem;
	}
	h1 {
		font-size: clamp(2em, 5vw, 3.2em);
		max-width: 18ch;
	}
	.hero p {
		font-size: 1.15em;
		color: var(--muted);
		max-width: 50ch;
		margin-bottom: 1.5rem;
	}
	.controls {
		display: grid;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}
	.controls > label {
		font-weight: 700;
	}
	input[type='search'] {
		font: inherit;
		min-height: 52px;
		padding: 0.75rem 1rem;
		border: 2px solid var(--border);
		border-radius: 12px;
		background: var(--bg);
		color: var(--text);
		max-width: 560px;
	}
	input[type='search']:focus {
		border-color: var(--primary);
	}
	fieldset {
		border: 0;
		padding: 0;
		margin: 0.75rem 0 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	legend {
		font-weight: 700;
		margin-bottom: 0.5rem;
	}
	.chip input {
		position: absolute;
		opacity: 0;
	}
	.chip span {
		display: inline-block;
		min-height: 44px;
		padding: 0.55rem 1rem;
		border: 2px solid var(--border);
		border-radius: 999px;
		cursor: pointer;
		font-weight: 600;
		transition: border-color 0.15s ease;
	}
	.chip span:hover {
		border-color: var(--primary);
	}
	.chip input:checked + span {
		background: var(--primary);
		border-color: var(--primary);
		color: var(--primary-ink);
	}
	.chip input:focus-visible + span {
		outline: 3px solid var(--focus);
		outline-offset: 3px;
	}
	.count {
		color: var(--muted);
	}
	.grid {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 1.25rem;
		grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
	}
	.grid li {
		display: flex;
	}
	.grid li > :global(*) {
		flex: 1;
	}
	.empty {
		padding: 2rem;
		border: 2px dashed var(--border);
		border-radius: var(--radius);
	}
</style>
