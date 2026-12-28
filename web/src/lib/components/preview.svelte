<script lang="ts">
	import { PUBLIC_STATIC_HOST } from '$app/env/public';

	let {
		image,
		title,
		domain,
		timeAgo,
		is_sk,
		is_svelte
	}: {
		image: string | null;
		title: string;
		domain: string;
		timeAgo: string;
		is_sk: boolean;
		is_svelte: boolean | null;
	} = $props();

	const src = `${PUBLIC_STATIC_HOST}/${encodeURIComponent(image ?? '')}`;
	let svelteDeclaration = $derived.by(() => {
		if (!is_sk && is_svelte) {
			return 'Svelte';
		}

		return 'SvelteKit';
	});
</script>

<a
	href={domain}
	target="_blank"
	class="flex flex-col rounded-sm border transition-colors duration-100 hover:border-primary focus:border-primary"
>
	<div class="relative aspect-1280/800 border-b">
		{#if image}
			<div class="absolute inset-0">
				<img
					loading="lazy"
					{src}
					alt={title}
					class="h-full w-full object-cover"
					width="580"
					height="360"
				/>
			</div>
		{:else}
			<div class="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
				No Image Found
			</div>
		{/if}
	</div>
	<div class="p-2">
		<h2 class="line-clamp-1 font-medium text-ellipsis text-primary">{domain}</h2>
		<p class="line-clamp-1 text-ellipsis">{title}</p>
		<div class="flex items-center gap-4 text-xs">
			<p class=" text-muted-foreground">{timeAgo}</p>
			<span class="bg-primary/10 p-1 text-primary">{svelteDeclaration}</span>
		</div>
	</div>
</a>
