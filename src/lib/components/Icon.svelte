<script lang="ts">
	import { icons, type IconName } from '#lib/icons.js';

	let { name, size = '1.25em' }: { name: IconName; size?: string } = $props();
</script>

<!-- Icons are always decorative: the text next to them carries the meaning. -->
<svg
	class="icon"
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	focusable="false"
>
	{#each icons[name] as d (d)}<path {d} />{/each}
</svg>

<style>
	.icon {
		flex: none;
		display: block;
	}
</style>
