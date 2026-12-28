<script lang="ts">
	let { caption, count }: { caption: string; count: number } = $props();

	let displayCount = $derived(
		Intl.NumberFormat('en-US', {
			notation: 'standard'
		}).format(count)
	);
</script>

<div class="flex h-24 flex-col justify-center rounded-md border p-4">
	<div class="text-2xl font-semibold text-primary">
		{displayCount}
	</div>
	<div>
		{caption}
	</div>
</div>
