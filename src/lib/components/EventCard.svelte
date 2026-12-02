<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { categoryIcon, categoryLabel } from '#lib/categories.js';
	import type { CommunityEvent, Locale } from '#lib/data/events.js';
	import Icon from './Icon.svelte';

	let { event, locale }: { event: CommunityEvent; locale: Locale } = $props();

	const main = $derived(event.categories[0]);
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- external source links -->
<article class="card" data-cat={main} aria-labelledby="ev-{event.id}">
	<div class="body">
		<div class="top">
			<span class="badge"><Icon name={categoryIcon[main]} /></span>
			<ul class="tags" aria-label={m.categories_label()}>
				{#each event.categories as c (c)}
					<li>{categoryLabel[c]()}</li>
				{/each}
			</ul>
		</div>
		<h3 id="ev-{event.id}">{event.title}</h3>
		<p>{event.description[locale]}</p>
	</div>
	<div class="stub">
		<dl>
			<div>
				<dt><Icon name="calendar" size="1.1em" />{m.when()}</dt>
				<dd>{event.when[locale]}</dd>
			</div>
			<div>
				<dt><Icon name="pin" size="1.1em" />{m.where()}</dt>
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
			{m.source()}
			<Icon name="external" size="1.05em" />
		</a>
	</div>
</article>

<style>
	.card {
		--cat-ink: var(--ink-festival);
		--cat-tint: var(--tint-festival);
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100%;
		background: var(--card);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease,
			border-color 0.2s ease;
	}
	.card[data-cat='library'] {
		--cat-ink: var(--ink-library);
		--cat-tint: var(--tint-library);
	}
	.card[data-cat='family'] {
		--cat-ink: var(--ink-family);
		--cat-tint: var(--tint-family);
	}
	.card[data-cat='holiday'] {
		--cat-ink: var(--ink-holiday);
		--cat-tint: var(--tint-holiday);
	}
	.card:hover,
	.card:focus-within {
		transform: translateY(calc(-1 * var(--lift)));
		box-shadow: var(--shadow-lg);
		border-color: var(--cat-ink);
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 1.5rem 1.5rem 1.25rem;
	}
	.top {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.4rem;
	}
	.badge {
		display: grid;
		place-items: center;
		flex: none;
		width: 2.6rem;
		height: 2.6rem;
		border-radius: 50%;
		background: var(--cat-tint);
		color: var(--cat-ink);
		border: 1px solid color-mix(in srgb, var(--cat-ink) 28%, transparent);
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.15rem 0.5rem;
		list-style: none;
		padding: 0;
		margin: 0;
		font-size: 0.75em;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
	}
	.tags li + li::before {
		content: '·';
		margin-right: 0.5rem;
	}
	h3 {
		font-size: 1.45em;
		margin: 0;
	}
	p {
		margin: 0;
		color: var(--muted);
	}

	/* Ticket stub: a perforated line with a notch cut from each side. */
	.stub {
		position: relative;
		display: grid;
		gap: 0.9rem;
		margin-top: auto;
		padding: 1.1rem 1.5rem 1.25rem;
		border-top: 2px dashed var(--border);
	}
	.stub::before,
	.stub::after {
		content: '';
		position: absolute;
		top: -11px;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: var(--bg);
		border: 1px solid var(--border);
	}
	.stub::before {
		left: -11px;
		clip-path: inset(0 0 0 50%);
	}
	.stub::after {
		right: -11px;
		clip-path: inset(0 50% 0 0);
	}
	.card:hover .stub::before,
	.card:hover .stub::after,
	.card:focus-within .stub::before,
	.card:focus-within .stub::after {
		border-color: var(--cat-ink);
	}
	dl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
		margin: 0;
	}
	dt {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		margin-bottom: 0.15rem;
		font-size: 0.75em;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--cat-ink);
	}
	dd {
		margin: 0;
		font-weight: 550;
		line-height: 1.4;
	}
	.source {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		align-self: flex-start;
		justify-self: start;
		min-height: 44px;
		font-weight: 650;
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-decoration-color: color-mix(in srgb, currentColor 35%, transparent);
	}
	.source:hover {
		text-decoration-color: currentColor;
	}
	.source :global(.icon) {
		transition: transform 0.15s ease;
	}
	.source:hover :global(.icon) {
		transform: translate(calc(0.5 * var(--lift)), calc(-0.5 * var(--lift)));
	}
	@media (max-width: 360px) {
		dl {
			grid-template-columns: 1fr;
		}
	}
</style>
