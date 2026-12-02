<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Icon from '#lib/components/Icon.svelte';
	import Ridges from '#lib/components/Ridges.svelte';
	import type { IconName } from '#lib/icons.js';

	const steps = [
		{ title: m.step_research, body: m.step_research_body },
		{ title: m.step_ideate, body: m.step_ideate_body },
		{ title: m.step_test, body: m.step_test_body },
		{ title: m.step_iterate, body: m.step_iterate_body }
	];

	const why: { icon: IconName; title: () => string; body: () => string }[] = [
		{ icon: 'type', title: m.why_fonts_title, body: m.why_fonts },
		{ icon: 'palette', title: m.why_color_title, body: m.why_color },
		{ icon: 'ticket', title: m.why_cards_title, body: m.why_cards },
		{ icon: 'accessibility', title: m.why_a11y_title, body: m.why_a11y }
	];

	const palette = ['#a63a1b', '#e8a73e', '#3d6a4d', '#2b5b8c', '#221c17', '#fbf6ee'];

	// Process wheel: four arcs, each ending in an arrowhead that points to the next step.
	const C = 120;
	const R = 86;
	const pt = (deg: number, r = R) => {
		const a = (deg * Math.PI) / 180;
		return [C + r * Math.cos(a), C + r * Math.sin(a)].map((n) => +n.toFixed(2));
	};
	const arcs = steps.map((_, i) => {
		const start = -90 + i * 90 + 2;
		const end = start + 76;
		const [x0, y0] = pt(start);
		const [x1, y1] = pt(end);
		const [nx, ny] = pt((start + end) / 2);
		return {
			d: `M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}`,
			head: [pt(end - 0.5, R + 25), pt(end + 10), pt(end - 0.5, R - 25)]
				.map((p) => p.join(','))
				.join(' '),
			nx,
			ny
		};
	});
</script>

<svelte:head><title>{m.about_title()} · {m.site_name()}</title></svelte:head>

<section class="page-hero">
	<div class="container">
		<p class="eyebrow"><Icon name="repeat" size="1.15em" />{m.about_eyebrow()}</p>
		<h1>{m.about_title()}</h1>
		<p class="lede">{m.about_intro()}</p>
	</div>
	<Ridges />
</section>

<div class="container">
	<div class="process">
		<svg class="wheel" viewBox="0 0 240 240" role="img" aria-label={m.wheel_label()}>
			<circle cx={C} cy={C} r={R} fill="none" stroke="var(--border)" stroke-width="2" />
			{#each arcs as arc, i (i)}
				<g style:--c="var(--step-{i + 1})" style:--ink="var(--step-ink-{i + 1})">
					<path class="arc" d={arc.d} />
					<polygon class="head" points={arc.head} />
					<text class="num" x={arc.nx} y={arc.ny}>{i + 1}</text>
				</g>
			{/each}
			<g transform="translate(106 88) scale(1.15)" class="center-icon">
				<path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
				<path d="M21 3v5h-5" />
			</g>
			<text class="center" x={C} y="142">{m.wheel_center()}</text>
		</svg>

		<ol class="steps">
			{#each steps as step, i (i)}
				<li style:--c="var(--step-{i + 1})" style:--ink="var(--step-ink-{i + 1})">
					<h2><span class="n" aria-hidden="true">{i + 1}</span>{step.title()}</h2>
					<p>{step.body()}</p>
				</li>
			{/each}
		</ol>
	</div>

	<section class="why" aria-labelledby="why-title">
		<h2 id="why-title">{m.why_title()}</h2>
		<ul class="why-grid">
			{#each why as w (w.icon)}
				<li>
					<span class="why-icon"><Icon name={w.icon} size="1.4em" /></span>
					<h3>{w.title()}</h3>
					<p>{w.body()}</p>
					{#if w.icon === 'type'}
						<p class="specimen" aria-hidden="true">
							<span class="serif">Aa</span><span class="sans">Aa</span>
						</p>
					{:else if w.icon === 'palette'}
						<ul class="swatches" aria-label={m.palette_label()}>
							{#each palette as hex (hex)}
								<li><span style:background={hex}></span><code>{hex}</code></li>
							{/each}
						</ul>
					{/if}
				</li>
			{/each}
		</ul>
	</section>
</div>

<style>
	.page-hero {
		background: var(--sand);
		padding-top: clamp(2.5rem, 7vw, 5rem);
	}
	h1 {
		font-size: clamp(2.3em, 1em + 3.4vw, 4em);
		font-weight: 600;
		max-width: 16ch;
		margin-bottom: 1rem;
	}
	.page-hero .lede {
		margin-bottom: 0.5rem;
	}

	/* Process */
	.process {
		display: grid;
		grid-template-columns: minmax(220px, 340px) 1fr;
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: center;
		margin-block: clamp(1.5rem, 4vw, 3rem) clamp(3rem, 7vw, 6rem);
	}
	@media (max-width: 760px) {
		.process {
			grid-template-columns: 1fr;
		}
		.wheel {
			max-width: 260px;
			margin-inline: auto;
		}
	}
	.wheel {
		width: 100%;
		height: auto;
		overflow: visible;
	}
	.arc {
		fill: none;
		stroke: var(--c);
		stroke-width: 30;
	}
	.head {
		fill: var(--c);
	}
	.num {
		fill: var(--ink);
		font: 700 17px var(--font-body);
		text-anchor: middle;
		dominant-baseline: central;
	}
	.center-icon {
		fill: none;
		stroke: var(--text);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.center {
		fill: var(--text);
		font: italic 600 17px var(--font-head);
		text-anchor: middle;
	}

	.steps {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
	}
	.steps li {
		padding: 1.4rem 1.5rem 1.5rem;
		background: var(--card);
		border: 1px solid var(--border);
		border-top: 5px solid var(--c);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
	}
	.steps h2 {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		font-size: 1.4em;
		margin-bottom: 0.4rem;
	}
	.n {
		display: grid;
		place-items: center;
		flex: none;
		width: 1.9rem;
		height: 1.9rem;
		border-radius: 50%;
		background: var(--c);
		color: var(--ink);
		font: 700 0.6em var(--font-body);
		letter-spacing: 0;
	}
	.steps p {
		margin: 0;
		color: var(--muted);
	}

	/* Why it looks this way */
	.why > h2 {
		font-size: clamp(1.8em, 1em + 2vw, 2.6em);
		margin-bottom: 1.5rem;
	}
	.why-grid {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 1.25rem;
		grid-template-columns: 1fr;
	}
	@media (min-width: 761px) {
		.why-grid {
			grid-template-columns: 1fr 1fr;
		}
	}
	.why-grid > li {
		display: flex;
		flex-direction: column;
		padding: 1.5rem;
		background: var(--sand);
		border: 1px solid var(--border);
		border-radius: var(--radius);
	}
	.why-icon {
		display: grid;
		place-items: center;
		width: 2.9rem;
		height: 2.9rem;
		margin-bottom: 1rem;
		border-radius: 50%;
		background: var(--card);
		color: var(--primary);
		border: 1px solid var(--border);
	}
	.why h3 {
		font-size: 1.35em;
		margin-bottom: 0.35rem;
	}
	.why-grid p {
		margin: 0;
		color: var(--muted);
	}
	.why-grid .specimen {
		display: flex;
		gap: 1.25rem;
		margin-top: auto;
		padding-top: 1.25rem;
		font-size: 2.4em;
		line-height: 1;
		color: var(--text);
	}
	.serif {
		font-family: var(--font-head);
		font-style: italic;
		font-weight: 600;
	}
	.sans {
		font-family: var(--font-body);
		font-weight: 600;
	}
	.swatches {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		list-style: none;
		padding: 1.25rem 0 0;
		margin: auto 0 0;
	}
	.swatches li {
		display: grid;
		justify-items: center;
		gap: 0.3rem;
	}
	.swatches span {
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 50%;
		border: 1px solid rgb(0 0 0 / 0.15);
	}
	:global(:root.a11y-contrast) .swatches span {
		border-color: #fff;
	}
	.swatches code {
		font-size: 0.7em;
		color: var(--muted);
	}
</style>
