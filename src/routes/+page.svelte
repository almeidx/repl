<script lang="ts">
	import Landing from "#lib/components/Landing.svelte";

	const code = `import { z } from "zod";

const port: number = z.coerce.number().parse("3000");
console.log(process.release.name, port);`;

	const facts = [
		{ title: "Real Node.js", text: "It runs in a sandbox inside the tab. There's no server to send your code to." },
		{ title: "TypeScript as it is", text: "No setup and no build step. Write it and run it." },
		{
			title: "npm packages",
			text: "Add them by name and get their types in the editor. It asks before every install.",
		},
		{
			title: "Links that carry the code",
			text: "It travels after the # in the link, a part that never reaches a server.",
		},
	];
</script>

<svelte:head>
	<title>repl · TypeScript in your browser</title>
	<meta
		name="description"
		content="Run TypeScript and JavaScript with npm packages in a Node.js sandbox that lives in your browser tab."
	/>
	<script src="/shared-link.js"></script>
</svelte:head>

<Landing
	name="REPL"
	title="Run TypeScript in a browser tab."
	open={{ href: "/editor", label: "Open the editor" }}
	repo="https://github.com/almeidx/repl"
	license="AGPL-3.0"
>
	{#snippet lede()}
		No project, no <code class="font-mono text-[0.9em]">npm init</code>, no file called
		<code class="font-mono text-[0.9em]">test2.js</code>. Open it, type something, and run it.
	{/snippet}

	<div class="mt-12 overflow-hidden rounded-lg border border-border font-mono text-sm leading-relaxed">
		<pre class="overflow-x-auto p-4">{code}</pre>
		<p class="border-t border-border bg-surface px-4 py-2 text-xs text-muted">Console</p>
		<pre class="overflow-x-auto bg-surface px-4 pb-4">node 3000</pre>
	</div>

	<dl class="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2">
		{#each facts as { title, text } (title)}
			<div>
				<dt class="font-semibold">{title}</dt>
				<dd class="mt-1 text-pretty text-muted">{text}</dd>
			</div>
		{/each}
	</dl>
</Landing>
