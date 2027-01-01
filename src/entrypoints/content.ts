import type { Session } from "@/lib/session/session";
import { scrobble } from "@/lib/settings";

export default defineContentScript({
	matches: ['https://music.youtube.com/*'],
	runAt: 'document_start',
	main() {
		browser.runtime.sendMessage({ type: "session", session: null });

		let session: Session = {
			title: "",
			artist: "",
			album: "",
			artwork: "",
			durationSeconds: 0,
			durationDisplay: "",
			ellapsedSeconds: 0,
			ellsapsedDisplay: "",
			playing: false,
		}

		let sentNowPlaying = false;
		let sentScrobble = false;
		let playedSeconds = 0;

		window.addEventListener('message', async (e) => {
			if (e.source !== window) return;
			if (!e.data?.meta || !e.data?.trackDurationSeconds || e.data?.playing === undefined) return;

			const meta = e.data.meta;
			const trackDurationSeconds = e.data.trackDurationSeconds;


			const isNewTrack = meta.title !== session.title
				|| meta.artist !== session.artist
				|| meta.album !== session.album;

			const canSendScrobbleRequest = trackDurationSeconds > 30 // Track has at least 30 seconds
				&& (playedSeconds >= trackDurationSeconds / 2 || playedSeconds > 4 * 60) // Played enough of the track or podcast (half the track or 4 minutes)
				&& !sentScrobble // Hasn't sent the scrobble request

			if (canSendScrobbleRequest) {
				sentScrobble = true;

				if (!(await scrobble.getValue()))
					return;

				browser.runtime.sendMessage({ type: "scrobble" });
			}

			if (isNewTrack) {
				sentNowPlaying = false;
				sentScrobble = false;

				playedSeconds = 0;
				session.title = meta.title;
				session.artist = meta.artist;
				session.album = meta.album;
				session.artwork = meta.artwork;
				session.durationSeconds = trackDurationSeconds;
			}

			playedSeconds++;

			if (!sentNowPlaying && playedSeconds >= 5) {
				if (!(await scrobble.getValue()))
					return;

				sentNowPlaying = true;

				browser.runtime.sendMessage({ type: "now_playing" });
			}

			session.playing = e.data.playing;

			browser.runtime.sendMessage({ type: "session", session: session });
		});

		window.addEventListener('pagehide', () => {
			browser.runtime.sendMessage({ session: null });
		});

		browser.runtime.onMessage.addListener((message) => {
			if (!message.action) return;

			if (message.action === 'yt_music_sync:previous')
				document.querySelector<HTMLElement>("ytmusic-player-bar .previous-button")?.click();

			if (message.action === 'yt_music_sync:play_pause')
				document.querySelector<HTMLElement>("ytmusic-player-bar #play-pause-button")?.click();

			if (message.action === 'yt_music_sync:skip')
				document.querySelector<HTMLElement>("ytmusic-player-bar .next-button")?.click();
		});
	},
});
