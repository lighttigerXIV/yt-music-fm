import { storage } from '#imports';

export interface Session {
	title: string;
	artist: string;
	album: string;
	artwork: string;
	durationSeconds: number;
	durationDisplay: string;
	ellapsedSeconds: number;
	ellsapsedDisplay: string;
	playing: boolean;
}

export const session = storage.defineItem<Session | null>(
	'local:session',
	{ fallback: null },
);
