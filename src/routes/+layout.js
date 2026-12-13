import { browser, dev } from '$app/env';
import { inject } from '@vercel/analytics';

export const prerender = true;

if (browser && !dev) {
	inject({ mode: 'production' });
}
