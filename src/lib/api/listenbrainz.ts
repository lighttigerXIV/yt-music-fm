import { token, listenBrainzURL, listenBrainzUsername } from "../settings";
import { session } from "../session/session";
import axios from "axios";

export type Track = {
	coverURL: string | null;
	name: string;
	artist: string;
	album: string;
	date: string;
}


async function getBaseURL(): Promise<string> {
	const url = await listenBrainzURL.getValue();
	return url.endsWith("/") ? url.slice(0, -1) : url;
}

export function sendNowPlaying() {
	sendInfo("playing_now");
}

export function sendScrobble() {
	sendInfo("single");
}

export async function sendInfo(listenType: "playing_now" | "single") {
	console.log("Sending " + listenType + " to API")

	const url = await getBaseURL();
	const currentSession = await session.getValue();
	const nowInSeconds = Math.floor(Date.now() / 1000);

	if (!currentSession) return;

	axios.post(`${url}/submit-listens`, {
		"listen_type": listenType,
		"payload": [
			{
				...(listenType === "single" && { listened_at: nowInSeconds }),
				"track_metadata": {
					"artist_name": currentSession.artist ?? "Session Error (YTM Sync)",
					"track_name": currentSession.title ?? "Session Error (YTM Sync)",
					"release_name": currentSession.album ?? "Session Error (YTM Sync)",
					"additional_info": {
						"duration_ms": currentSession.durationSeconds!! * 1000,
						"media_player": "YouTube Music",
						"submission_client": "YouTube Music Sync (Extension)"
					}
				},

			}
		]
	}, {
		adapter: "fetch",
		headers: {
			"Authorization": `Token ${await token.getValue()}`,
			"Content-Type": "application/json"
		}
	}).catch(error => {
		console.log(JSON.stringify(error.response?.data));
		console.log(error.config?.data);
	})
}

export async function getListeningHistory(): Promise<Track[]> {
	const username = await listenBrainzUsername.getValue();

	if (username.trim() === "") return [];

	const response = await axios.get(`https://api.listenbrainz.org/1/user/${username}/listens?count=14`, {
		adapter: "fetch",
	});

	const data = response.data.payload.listens;

	const tracks: Track[] = data.map((listened_track: any) => {
		const metadata = listened_track.track_metadata
		const mbidMapping = metadata.mbid_mapping

		const cover = mbidMapping?.caa_id && mbidMapping?.caa_release_mbid
			? `https://coverartarchive.org/release/${mbidMapping.caa_release_mbid}/${mbidMapping.caa_id}-250.jpg`
			: ""

		const track: Track = {
			coverURL: cover,
			name: metadata.track_name,
			artist: metadata.artist_name,
			album: metadata.release_name,
			date: getFormattedDate(listened_track.listened_at),
		}

		return track
	});

	return tracks;
}

function getFormattedDate(uts: string): string {
	const date = new Date(parseInt(uts) * 1000)

	return new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Europe/Lisbon',
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		hour12: false
	}).format(date).replace(',', ' -');
}