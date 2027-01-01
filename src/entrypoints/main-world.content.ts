export default defineContentScript({
	matches: ['https://music.youtube.com/*'],
	world: 'MAIN',
	main() {
		setInterval(async () => {
			const metadata = navigator.mediaSession.metadata;
			const domTime = document.querySelector("ytmusic-player-bar .time-info")?.textContent.trim();

			const metaTitle = metadata?.title ?? "";
			const metaArtist = metadata?.artist ?? "";
			const metaAlbum = metadata?.album ?? "";
			const metaArtwork = metadata?.artwork[metadata.artwork.length - 1]?.src ?? "";

			if (metaArtist === "" || metaTitle === "" || !domTime)
				return

			const [_currentStr, lengthStr] = domTime?.split("/").map(s => s.trim()) ?? [];
			const trackDurationSeconds = timeDisplayToSeconds(lengthStr!!);

			window.postMessage({
				meta: {
					title: metaTitle,
					artist: metaArtist,
					album: metaAlbum,
					artwork: metaArtwork
				},
				trackDurationSeconds: trackDurationSeconds,
				playing: navigator.mediaSession.playbackState === "playing"
			}, location.origin);
		}, 1000);
	},
});

function timeDisplayToSeconds(timeStr: string): number {
	const parts = timeStr.split(":").map(Number);

	if (parts.length === 2) {
		const [min, sec] = parts;
		return min!! * 60 + sec!!;
	} else if (parts.length === 3) {
		const [h, min, sec] = parts;
		return h!! * 3600 + min!! * 60 + sec!!;
	}

	return 0;
}
