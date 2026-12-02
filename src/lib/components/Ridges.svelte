<script lang="ts">
	/**
	 * Layered mountain ridges used as a section divider.
	 * Only the front layer reaches the bottom edge, so the edge's anti-aliased pixel row
	 * never mixes in the back layers' colors (which shows up as a thin line).
	 * `hero`: sits at the bottom of a sand section and fades into the page background.
	 * `footer`: sits on the page background and rises into the dark footer.
	 */
	let { variant = 'hero' }: { variant?: 'hero' | 'footer' } = $props();
</script>

<svg
	class="ridges {variant}"
	viewBox="0 0 1440 160"
	preserveAspectRatio="none"
	aria-hidden="true"
	focusable="false"
>
	{#if variant === 'hero'}
		<path
			class="far"
			d="M0 150V92l90-30 70 22 110-58 95 44 80-26 120 52 95-40 130 36 105-54 120 48 90-22 115 40 95-30 125 34V150Z"
		/>
		<path
			class="mid"
			d="M0 150V118l120-34 90 26 140-44 120 40 150-30 110 28 160-46 140 44 120-24 140 30 150-20V150Z"
		/>
		<path
			class="near"
			d="M0 160V134C180 116 360 112 560 126S960 148 1160 130 1380 112 1440 118V160Z"
		/>
	{:else}
		<path
			class="mid"
			d="M0 150V96l110-38 90 30 150-52 120 44 140-34 120 36 170-50 130 46 110-26 150 34 150-24V150Z"
		/>
		<path
			class="near"
			d="M0 160V128C200 104 400 100 620 116S1020 140 1220 118 1400 100 1440 106V160Z"
		/>
	{/if}
</svg>

<style>
	.ridges {
		display: block;
		width: 100%;
		height: clamp(64px, 11vw, 150px);
		margin-bottom: -2px;
		position: relative;
	}
	.far {
		fill: var(--ridge-far);
	}
	.mid {
		fill: var(--ridge-mid);
	}
	.near {
		fill: var(--bg);
	}
	.footer .mid {
		fill: var(--ridge-footer);
	}
	.footer .near {
		fill: var(--pine);
	}
</style>
