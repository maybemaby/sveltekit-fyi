<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { resolve } from '$app/paths';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex h-full flex-col">
	<header
		class="mx-auto flex h-(--header-height) w-full max-w-screen-xl items-center justify-between p-4"
	>
		<div class="flex items-center gap-4">
			<a class="mr-4 text-xl" href={resolve('')}>sveltekit.fyi</a>
			<a href={resolve('hits')}>
				<div>sites</div>
			</a>
		</div>

		<nav class="flex items-center gap-4">
			<a
				href="https://github.com/maybemaby/sveltekit-fyi"
				target="_blank"
				rel="noopener noreferrer"
				class="font-mono"
			>
				Source
			</a>
		</nav>
	</header>
	<main class="mx-auto w-full max-w-screen-xl flex-1 p-4">
		{@render children()}
	</main>
</div>
