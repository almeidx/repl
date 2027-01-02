<script lang="ts">
	import { settings } from "#lib/settings.svelte.js";

	const next = $derived(settings.theme === "dark" ? "light" : "dark");
</script>

<button
	type="button"
	class="grid size-8 shrink-0 place-items-center rounded-md border border-border transition-colors hover:bg-raised"
	aria-label="Switch to {next} theme"
	title="Switch to {next} theme"
	onclick={() => (settings.theme = next)}
>
	<svg
		width="16"
		height="16"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		{#if next === "light"}
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
		{:else}
			<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
		{/if}
	</svg>
</button>
