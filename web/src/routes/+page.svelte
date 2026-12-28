<script lang="ts">
	import { Plot, Line } from 'svelteplot';
	import { resolve } from '$app/paths';
	import StatBox from '#lib/components/stat-box.svelte';
	import Preview from '#lib/components/preview.svelte';
	import { formatTimeAgo } from '#lib/utils.js';
	import { getFeaturedDomains, getSiteCountSnapshots, getStats } from './scans.remote';
	import Radar from '#lib/components/radar.svelte';
	import { browser } from '$app/env';

	let stats = await getStats();
	let snapshots = await getSiteCountSnapshots();
	let featuredDomains = await getFeaturedDomains({ limit: 3 });
	let featured = $derived(
		featuredDomains.map((domain) => ({
			...domain,
			timeAgo: formatTimeAgo(domain.first_seen_at)
		}))
	);
	const featuredHref = resolve('/hits?filter=featured');
	let utcSnapshots = $derived.by(() =>
		snapshots.map((s) => ({ ...s, snapshotAt: s.snapshotAt * 1000 }))
	);

	let signals = $derived.by(() =>
		stats.signals.map((s) => ({
			...s,
			count: Intl.NumberFormat('en-US', {
				notation: 'standard'
			}).format(s.count)
		}))
	);
</script>

<div>
	<h1 class="mb-4 text-2xl font-semibold">Overview</h1>
	<div class="mb-4 grid gap-2 md:grid-cols-3">
		<StatBox count={stats.scans.confirmedSites} caption="Confirmed Sveltekit Sites" />
		<StatBox count={stats.scans.svelteOnlySites} caption="Svelte Only Sites" />
		<StatBox count={stats.scans.totalScans} caption="Domains Scanned" />
		<StatBox count={stats.scans.totalObserved} caption="Domains Observed" />
	</div>

	{#if featured.length > 0}
		<section class="my-8">
			<div class="mb-4 flex items-start justify-between">
				<span>
					<h2 class="text-xl font-semibold">Featured Sites</h2>
					<p class="text-muted-foreground">Websites chosen by the sveltekit.fyi authors</p>
				</span>
				<a class="text-primary hover:underline" href={featuredHref}>View all</a>
			</div>
			<div class="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
				{#each featured as domain (domain.domain)}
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
		</section>
	{/if}

	<div class="mb-4">
		<h2 class="mb-4 text-xl font-semibold">SvelteKit Sites Detected Over Time</h2>
		<Plot y={{ grid: true, label: false }} x={{ label: 'Time', type: 'utc' }} marginTop={20}>
			<Line lineClass="text-primary" data={utcSnapshots} x="snapshotAt" y="kitCount" />
		</Plot>
		<h2 class="mb-4 text-xl font-semibold">Svelte Only Sites Detected Over Time</h2>
		<Plot y={{ grid: true, label: false }} x={{ label: 'Time', type: 'utc' }} marginTop={20}>
			<Line lineClass="text-primary" data={utcSnapshots} x="snapshotAt" y="svelteCount" />
		</Plot>
	</div>

	<h2 class="mb-2 text-xl font-semibold">Signals used to detect Sveltekit</h2>
	<div class="grid grid-cols-[300px_1fr] gap-1">
		{#each signals as signal (signal.signals)}
			<div class="font-mono">{signal.signals}</div>
			<div class="font-mono">{signal.count}</div>
		{/each}
	</div>
	<div class="grid place-items-center">
		{#if browser}
			<Radar />
			<p class="font-mono">SEARCHING FOR SVELTEKIT SITES...</p>
		{/if}
	</div>
</div>
