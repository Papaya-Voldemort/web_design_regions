<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { a11y } from '#lib/a11y.svelte.js';
	import type { A11ySettings } from '#lib/settings.js';
	import Icon from './Icon.svelte';

	let dialog: HTMLDialogElement;

	const options: { key: keyof A11ySettings; label: () => string; desc: () => string }[] = [
		{ key: 'contrast', label: m.setting_contrast, desc: m.setting_contrast_desc },
		{ key: 'large', label: m.setting_large, desc: m.setting_large_desc },
		{ key: 'dyslexia', label: m.setting_dyslexia, desc: m.setting_dyslexia_desc },
		{ key: 'motion', label: m.setting_motion, desc: m.setting_motion_desc }
	];
</script>

<button
	class="btn ghost open"
	type="button"
	aria-haspopup="dialog"
	onclick={() => dialog.showModal()}
>
	<Icon name="accessibility" size="1.4em" />
	<span class="label">{m.settings_open()}</span>
</button>

<dialog bind:this={dialog} aria-labelledby="settings-title" closedby="any">
	<div class="inner">
		<div class="head">
			<span class="badge"><Icon name="accessibility" size="1.6em" /></span>
			<div>
				<h2 id="settings-title">{m.settings_title()}</h2>
				<p>{m.settings_intro()}</p>
			</div>
		</div>
		<div class="options">
			{#each options as opt (opt.key)}
				<label class="option">
					<span class="text">
						<span class="name" id="opt-{opt.key}">{opt.label()}</span>
						<span class="desc" id="opt-{opt.key}-desc">{opt.desc()}</span>
					</span>
					<input
						type="checkbox"
						role="switch"
						aria-labelledby="opt-{opt.key}"
						aria-describedby="opt-{opt.key}-desc"
						checked={a11y.value[opt.key]}
						onchange={(e) => a11y.set(opt.key, e.currentTarget.checked)}
					/>
				</label>
			{/each}
		</div>
		<div class="actions">
			<button class="btn ghost" type="button" onclick={() => a11y.reset()}>
				{m.settings_reset()}
			</button>
			<button class="btn" type="button" onclick={() => dialog.close()}>
				{m.settings_close()}
			</button>
		</div>
	</div>
</dialog>

<style>
	.open {
		min-height: 50px;
		padding-inline: 0.9rem 1.1rem;
	}
	@media (max-width: 1023px) {
		.open {
			width: 50px;
			padding: 0;
		}
		.label {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}

	dialog {
		width: min(460px, 100% - 2rem);
		max-height: calc(100dvh - 2rem);
		padding: 0;
		border: 1px solid var(--border);
		border-radius: 24px;
		background: var(--card);
		color: var(--text);
		box-shadow: var(--shadow-lg);
	}
	dialog[open] {
		animation: pop 0.2s ease-out;
	}
	dialog::backdrop {
		background: rgb(34 28 23 / 0.45);
		backdrop-filter: blur(3px);
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: translateY(8px) scale(0.98);
		}
	}
	.inner {
		padding: clamp(1.25rem, 4vw, 1.75rem);
	}
	.head {
		display: flex;
		gap: 0.9rem;
		align-items: flex-start;
	}
	.badge {
		display: grid;
		place-items: center;
		flex: none;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		background: var(--tint-festival);
		color: var(--primary);
		border: 1px solid color-mix(in srgb, var(--primary) 25%, transparent);
	}
	h2 {
		font-size: 1.45em;
		margin: 0.15rem 0 0.2rem;
	}
	.head p {
		margin: 0;
		color: var(--muted);
		font-size: 0.92em;
	}
	.options {
		margin-block: 1.25rem 1.5rem;
		border-top: 1px solid var(--border);
	}
	.option {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-height: 44px;
		padding-block: 0.85rem;
		border-bottom: 1px solid var(--border);
		cursor: pointer;
	}
	.text {
		display: grid;
		gap: 0.1rem;
	}
	.name {
		font-weight: 650;
	}
	.desc {
		color: var(--muted);
		font-size: 0.88em;
	}

	/* Switch: a styled checkbox that keeps its native semantics. */
	input[role='switch'] {
		appearance: none;
		flex: none;
		position: relative;
		width: 3em;
		height: 1.75em;
		margin: 0;
		border-radius: 999px;
		border: 2px solid var(--border-strong);
		background: var(--border-strong);
		cursor: pointer;
		transition:
			background-color 0.2s ease,
			border-color 0.2s ease;
	}
	input[role='switch']::before {
		content: '';
		position: absolute;
		top: 50%;
		left: 2px;
		width: calc(1.75em - 8px);
		height: calc(1.75em - 8px);
		border-radius: 50%;
		background: var(--card);
		box-shadow: 0 1px 3px rgb(0 0 0 / 0.25);
		translate: 0 -50%;
		transition: translate 0.2s ease;
	}
	input[role='switch']:checked {
		background: var(--primary);
		border-color: var(--primary);
	}
	input[role='switch']:checked::before {
		translate: calc(3em - 1.75em) -50%;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		justify-content: flex-end;
	}
</style>
