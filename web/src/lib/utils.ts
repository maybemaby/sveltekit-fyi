import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function formatTimeAgo(unixSeconds: number, now = Math.floor(Date.now() / 1000)) {
	const secondsAgo = now - unixSeconds;
	const hoursAgo = Math.floor(secondsAgo / 3600);

	if (hoursAgo >= 24) {
		const daysAgo = Math.floor(hoursAgo / 24);
		return `${daysAgo} day${daysAgo !== 1 ? 's' : ''} ago`;
	}

	if (hoursAgo < 1) {
		const minutesAgo = Math.floor(secondsAgo / 60);
		return `${minutesAgo} minute${minutesAgo !== 1 ? 's' : ''} ago`;
	}

	return `${hoursAgo} hour${hoursAgo !== 1 ? 's' : ''} ago`;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, 'child'> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, 'children'> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
