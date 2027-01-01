<script lang="ts">
	import "@fontsource-variable/atkinson-hyperlegible-mono";
	import "@fontsource-variable/atkinson-hyperlegible-next";
	import type { Snippet } from "svelte";
	import ThemeToggle from "./ThemeToggle.svelte";

	interface Props {
		name: string;
		title: string;
		lede: Snippet;
		open: { href: string; label: string };
		repo: string;
		license: string;
		children: Snippet;
	}

	let { name, title, lede, open, repo, license, children }: Props = $props();
</script>

<div class="landing mx-auto flex min-h-dvh max-w-4xl flex-col px-4 py-4 sm:py-8">
	<header class="flex items-center justify-between gap-4 py-4">
		<p class="flex items-center gap-3 text-2xl font-bold">
			<img src="/favicon.svg" alt="" width="40" height="40" class="rounded-lg" />
			{name}
		</p>
		<div class="-mr-2"><ThemeToggle /></div>
	</header>

	<main class="flex-1">
		<h1 class="mt-8 max-w-2xl text-3xl leading-tight font-bold text-balance sm:mt-12 sm:text-4xl">{title}</h1>
		<p class="mt-4 max-w-prose text-lg text-pretty text-muted">{@render lede()}</p>
		<a class="open mt-6 inline-block rounded-md bg-accent px-5 py-2.5 font-semibold text-bg" href={open.href}>
			{open.label}
		</a>

		{@render children()}
	</main>

	<footer class="mt-16 flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-xs text-muted">
		<p>made by <a href="https://almeidx.dev">Almeida</a> · <a href="https://almeidx.dev/projects">other projects</a></p>
		<p><a href={repo}>source</a> · {license}</p>
	</footer>
</div>

<style>
	/* The look of almeidx.dev. Set on the root, where app.css derives every color and font from these. */
	:global(:root:has(.landing)) {
		--bg: hsl(240 25% 99%);
		--surface: hsl(237 22% 95%);
		--raised: hsl(237 22% 92%);
		--border: hsl(237 16% 89%);
		--fg: hsl(237 24% 11%);
		--muted: hsl(237 8% 42%);
		--accent: hsl(342 68% 44%);
		--font-sans: "Atkinson Hyperlegible Next Variable", ui-sans-serif, system-ui, sans-serif;
		--font-mono: "Atkinson Hyperlegible Mono Variable", ui-monospace, monospace;
		overflow: auto;
		font-size: 100%;
		scrollbar-gutter: stable;
	}

	:global(:root[data-theme="dark"]:has(.landing)) {
		--bg: hsl(237 24% 8%);
		--surface: hsl(237 20% 12%);
		--raised: hsl(237 20% 15%);
		--border: hsl(237 18% 18%);
		--fg: hsl(237 20% 94%);
		--muted: hsl(237 12% 66%);
		--accent: hsl(342 82% 67%);
	}

	:global(:root:has(.landing) body) {
		overflow: visible;
		font-size: 1rem;
	}

	.landing :global(a:not(.open)) {
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--accent) 50%, transparent);
		text-decoration-thickness: 1px;
		text-underline-offset: 4px;
		transition: text-decoration-color 0.15s;
	}

	.landing :global(a:not(.open):hover) {
		text-decoration-color: var(--accent);
	}

	.open {
		transition: opacity 0.15s;
	}

	.open:hover {
		opacity: 0.9;
	}
</style>
