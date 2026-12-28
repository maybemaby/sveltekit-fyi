import { defineEnvVars } from '@sveltejs/kit/env';
import * as v from 'valibot';

export const variables = defineEnvVars({
	PUBLIC_STATIC_HOST: { public: true, schema: v.optional(v.string()) }
});
