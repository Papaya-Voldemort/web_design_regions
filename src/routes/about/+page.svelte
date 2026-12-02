<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';

	const steps = [
		{ title: m.step_research, body: m.step_research_body },
		{ title: m.step_ideate, body: m.step_ideate_body },
		{ title: m.step_test, body: m.step_test_body },
		{ title: m.step_iterate, body: m.step_iterate_body }
	];
	const why = [m.why_fonts, m.why_color, m.why_cards, m.why_a11y];
</script>

<svelte:head><title>{m.about_title()} · {m.site_name()}</title></svelte:head>

<div class="container">
	<h1>{m.about_title()}</h1>
	<p class="intro">{m.about_intro()}</p>

	<div class="process">
		<svg viewBox="0 0 200 200" role="img" aria-label={m.wheel_label()}>
			<circle cx="100" cy="100" r="78" fill="none" stroke="var(--border)" stroke-width="22" />
			{#each steps.keys() as i (i)}
				<circle
					class="seg"
					cx="100"
					cy="100"
					r="78"
					fill="none"
					stroke="var(--primary)"
					stroke-width="22"
					stroke-dasharray="112 378"
					transform="rotate({i * 90 - 88} 100 100)"
					opacity={1 - i * 0.18}
				/>
			{/each}
			<text
				x="100"
				y="108"
				text-anchor="middle"
				fill="var(--text)"
				font-size="22"
				font-weight="700"
			>
				↻
			</text>
		</svg>
		<ol class="steps">
			{#each steps as step, i (i)}
				<li>
					<h2><span aria-hidden="true">{i + 1}</span> {step.title()}</h2>
					<p>{step.body()}</p>
				</li>
			{/each}
		</ol>
	</div>

	<h2>{m.why_title()}</h2>
	<ul class="why">
		{#each why as w, i (i)}<li>{w()}</li>{/each}
	</ul>
</div>

<style>
	h1 {
		margin-top: 3rem;
		font-size: clamp(2em, 4vw, 2.8em);
	}
	.intro {
		color: var(--muted);
		max-width: 60ch;
	}
	.process {
		display: grid;
		grid-template-columns: minmax(180px, 280px) 1fr;
		gap: 2rem;
		align-items: center;
		margin-block: 2rem 3rem;
	}
	@media (max-width: 700px) {
		.process {
			grid-template-columns: 1fr;
		}
		svg {
			max-width: 220px;
			margin-inline: auto;
		}
	}
	svg .seg {
		transition: stroke-width 0.2s ease;
	}
	svg:hover .seg {
		stroke-width: 26;
	}
	.steps {
		list-style: none;
		padding: 0;
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
	}
	.steps li {
		padding: 1.25rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: var(--radius);
	}
	.steps h2 {
		font-size: 1.15em;
		display: flex;
		gap: 0.5rem;
		align-items: center;
	}
	.steps h2 span {
		display: grid;
		place-items: center;
		width: 1.8em;
		height: 1.8em;
		border-radius: 50%;
		background: var(--primary);
		color: var(--primary-ink);
		font-size: 0.85em;
	}
	.steps p {
		margin: 0;
	}
	.why {
		display: grid;
		gap: 0.75rem;
		max-width: 70ch;
	}
</style>
