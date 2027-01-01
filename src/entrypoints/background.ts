import { sendNowPlaying, sendScrobble } from '@/lib/api/listenbrainz';
import { session, type Session } from '@/lib/session/session';

type BackgroundMessage = { type: "session"; session: Session } | { type: "now_playing" } | { type: "scrobble" }

export default defineBackground(() => {
	browser.runtime.onMessage.addListener((msg: BackgroundMessage, sender) => {
		const tabId = sender.tab?.id;
		if (tabId === undefined) return;

		switch (msg.type) {
			case "session": {
				session.setValue(msg.session);
				break;
			}

			case "now_playing": {
				sendNowPlaying();
				break;
			}

			case "scrobble": {
				sendScrobble();
				break;
			}
		}
	});

	browser.tabs.onRemoved.addListener(async (tabId) => {
		session.setValue(null);
	});

	browser.runtime.onStartup.addListener(() => session.setValue(null));
});
