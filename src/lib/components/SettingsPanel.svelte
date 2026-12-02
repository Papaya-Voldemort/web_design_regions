<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { a11y } from '#lib/a11y.svelte.js';
	import type { A11ySettings } from '#lib/settings.js';

	let dialog: HTMLDialogElement;

	const options: { key: keyof A11ySettings; label: () => string }[] = [
		{ key: 'contrast', label: m.setting_contrast },
		{ key: 'large', label: m.setting_large },
		{ key: 'dyslexia', label: m.setting_dyslexia },
		{ key: 'motion', label: m.setting_motion }
	];
</script>

<button class="btn ghost" type="button" onclick={() => dialog.showModal()}>
	<span aria-hidden="true">⚙</span>
	{m.settings_open()}
</button>

<dialog bind:this={dialog} aria-labelledby="settings-title">
	<h2 id="settings-title">{m.settings_title()}</h2>
	<div class="options">
		{#each options as opt (opt.key)}
			<label class="switch">
				<input
					type="checkbox"
					role="switch"
					checked={a11y.value[opt.key]}
					onchange={(e) => a11y.set(opt.key, e.currentTarget.checked)}
				/>
				<span>{opt.label()}</span>
			</label>
		{/each}
	</div>
	<div class="actions">
		<button class="btn ghost" type="button" onclick={() => a11y.reset()}>
			{m.settings_reset()}
		</button>
		<button class="btn" type="button" onclick={() => dialog.close()}>{m.settings_close()}</button>
	</div>
</dialog>

<style>
	dialog {
		border: 2px solid var(--border);
		border-radius: var(--radius);
		background: var(--bg);
		color: var(--text);
		padding: 1.75rem;
		width: min(420px, 100% - 2rem);
	}
	dialog::backdrop {
		background: rgb(0 0 0 / 0.5);
	}
	.options {
		display: grid;
		gap: 0.75rem;
		margin-block: 1rem 1.5rem;
	}
	.switch {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 44px;
		cursor: pointer;
	}
	.switch input {
		width: 1.4em;
		height: 1.4em;
		accent-color: var(--primary);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		justify-content: flex-end;
	}
</style>
