<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import Preview from '#lib/components/preview.svelte';
	import * as Pagination from '#lib/components/ui/pagination/index.js';
	import { cn, formatTimeAgo } from '#lib/utils.js';
	import { getDomains, getStats, type DomainListingOrder } from '../scans.remote';

	const perPage = 30;

	let pg = $derived.by(() => {
		const pageParam = page.url.searchParams.get('page');

		return pageParam ? parseInt(pageParam) : 1;
	});

	const validOrders = new Set<DomainListingOrder>(['seen_at', 'seen_count']);

	let order = $derived.by<DomainListingOrder>(() => {
		const orderParam = page.url.searchParams.get('order');

		if (orderParam && validOrders.has(orderParam as DomainListingOrder)) {
			return orderParam as DomainListingOrder;
		}

		return 'seen_at';
	});

	let showFeatured = $derived(page.url.searchParams.get('filter') === 'featured');

	let stats = await getStats();

	let domains = $derived(
		await getDomains({
			page: pg,
			order,
			...(showFeatured ? { filter: 'featured' as const } : {})
		})
	);

	let datedDomains = $derived.by(() => {
		return domains.map((d) => ({
			...d,
			timeAgo: formatTimeAgo(d.first_seen_at)
		}));
	});

	let total = $derived(domains[0]?.total ?? 0);
	let pageCount = $derived(Math.max(1, Math.ceil(total / perPage)));

	async function handlePageChange(nextPage: number) {
		const url = new URL(page.url.href);

		if (nextPage <= 1) {
			url.searchParams.delete('page');
		} else {
			url.searchParams.set('page', String(nextPage));
		}

		await goto(url, {
			reset: false
		});
	}

	async function handleOrderChange(newOrder: DomainListingOrder) {
		const url = new URL(page.url.href);

		url.searchParams.delete('filter');

		if (showFeatured) {
			url.searchParams.delete('page');
		}

		if (newOrder === 'seen_at') {
			url.searchParams.delete('order');
		} else {
			url.searchParams.set('order', newOrder);
		}

		await goto(url, {
			reset: false
		});
	}

	async function handleFeaturedChange() {
		const url = new URL(page.url.href);

		url.searchParams.set('filter', 'featured');
		url.searchParams.delete('order');
		url.searchParams.delete('page');

		await goto(url, {
			reset: false
		});
	}
</script>

<div class="h-full">
	<p class="mb-2 text-muted-foreground">
		{showFeatured ? `${total} featured sites` : `${stats.scans.confirmedSites} sites`}
	</p>
	<div class="mb-4 flex">
		<button
			class={cn('border p-2', showFeatured && 'border-primary bg-primary/10 text-primary')}
			onclick={handleFeaturedChange}
		>
			Featured
		</button>
		<button
			class={cn(
				'border border-l-0 p-2',
				!showFeatured && order === 'seen_at' && 'border-l border-primary bg-primary/10 text-primary'
			)}
			onclick={() => handleOrderChange('seen_at')}
		>
			Last Seen
		</button>
		<button
			class={cn(
				'border border-l-0 p-2',
				!showFeatured &&
					order === 'seen_count' &&
					'border-l border-primary bg-primary/10 text-primary'
			)}
			onclick={() => handleOrderChange('seen_count')}
		>
			Most Mentions on Bluesky
		</button>
	</div>

	{#if datedDomains.length === 0}
		<p class="text-muted-foreground">
			{showFeatured ? 'No featured sites found.' : 'No sites found.'}
		</p>
	{:else}
		<div class="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
			{#each datedDomains as domain (domain.domain)}
				<Preview
					domain={domain.domain}
					title={domain.title}
					timeAgo={domain.timeAgo}
					image={domain.og_image || domain.screenshot_path}
					is_sk={domain.is_sk}
					is_svelte={domain.is_svelte}
				/>
			{/each}
		</div>
	{/if}

	{#if pageCount > 1}
		<div class="my-8 flex justify-center">
			<Pagination.Root
				count={total}
				{perPage}
				page={pg}
				siblingCount={1}
				onPageChange={handlePageChange}
			>
				{#snippet children({ pages, currentPage })}
					<Pagination.Content>
						<Pagination.Item>
							<Pagination.Previous />
						</Pagination.Item>

						{#each pages as pageItem (pageItem.key)}
							{#if pageItem.type === 'ellipsis'}
								<Pagination.Item>
									<Pagination.Ellipsis />
								</Pagination.Item>
							{:else}
								<Pagination.Item>
									<Pagination.Link page={pageItem} isActive={currentPage === pageItem.value}>
										{pageItem.value}
									</Pagination.Link>
								</Pagination.Item>
							{/if}
						{/each}

						<Pagination.Item>
							<Pagination.Next />
						</Pagination.Item>
					</Pagination.Content>
				{/snippet}
			</Pagination.Root>
		</div>
	{/if}
</div>
