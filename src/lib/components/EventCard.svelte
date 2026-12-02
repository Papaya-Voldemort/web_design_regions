<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import type { CommunityEvent, Locale } from '#lib/data/events.js';

	let { event, locale }: { event: CommunityEvent; locale: Locale } = $props();

	const catLabel = {
		festival: m.cat_festival,
		library: m.cat_library,
		family: m.cat_family,
		holiday: m.cat_holiday
	};
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- external source links -->
<article class="card" aria-labelledby="ev-{event.id}">
	<ul class="tags" aria-label={m.filter_label()}>
		{#each event.categories as c (c)}
			<li>{catLabel[c]()}</li>
		{/each}
	</ul>
	<h3 id="ev-{event.id}">{event.title}</h3>
	<p>{event.description[locale]}</p>
	<dl>
		<div>
			<dt>{m.when()}</dt>
			<dd>{event.when[locale]}</dd>
		</div>
		<div>
			<dt>{m.where()}</dt>
			<dd>{event.where}</dd>
		</div>
	</dl>
	<a
		class="source"
		href={event.source}
		target="_blank"
		rel="noopener noreferrer"
		aria-label={m.source_aria({ title: event.title })}
	>
		{m.source()} →
	</a>
</article>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1.5rem;
		background: var(--bg);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
		transition:
			transform 0.2s ease,
			border-color 0.2s ease;
	}
	.card:hover,
	.card:focus-within {
		transform: translateY(-4px);
		border-color: var(--primary);
	}
	h3 {
		font-size: 1.3em;
	}
	p {
		margin: 0;
		color: var(--muted);
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.tags li {
		font-size: 0.8em;
		font-weight: 600;
		padding: 0.15rem 0.6rem;
		border-radius: 999px;
		background: var(--surface);
		border: 1px solid var(--border);
	}
	dl {
		margin: 0.5rem 0;
		display: grid;
		gap: 0.25rem;
	}
	dl div {
		display: flex;
		gap: 0.5rem;
	}
	dt {
		font-weight: 700;
	}
	dt::after {
		content: ':';
	}
	dd {
		margin: 0;
	}
	.source {
		margin-top: auto;
		font-weight: 600;
		align-self: flex-start;
		padding-block: 0.6rem;
	}
</style>
