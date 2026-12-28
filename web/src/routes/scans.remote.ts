import { query } from '$app/server';
import { apiClient } from '#lib/api.js';
import * as v from 'valibot';

const domainListingSchema = v.object({
	page: v.optional(v.pipe(v.number(), v.integer())),
	order: v.optional(v.picklist(['seen_at', 'seen_count']), 'seen_at'),
	filter: v.optional(v.picklist(['featured']))
});

type Defined<T> = T extends undefined ? never : T;

export type DomainListingQuery = v.InferInput<typeof domainListingSchema>;
export type DomainListingOrder = Defined<DomainListingQuery['order']>;

export const getDomains = query(domainListingSchema, async (data) => {
	const res = await apiClient.getDomainListings(data.page, data.order, data.filter);

	if (res.isErr()) {
		throw res.error;
	}

	return res.value;
});

const featuredDomainSchema = v.object({
	limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 10)
});

export const getFeaturedDomains = query(featuredDomainSchema, async (data) => {
	const res = await apiClient.getFeaturedDomainListings(data.limit);

	if (res.isErr()) {
		throw res.error;
	}

	return res.value;
});

export const getStats = query(async () => {
	const res = await apiClient.getScanStats();

	if (res.isErr()) {
		throw res.error;
	}

	return res.value;
});

export const getSiteCountSnapshots = query(async () => {
	const res = await apiClient.getSnapshots();

	if (res.isErr()) {
		throw res.error;
	}

	return res.value;
});
