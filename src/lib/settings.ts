import { storage } from "#imports";

export const token = storage.defineItem<string>("local:token", {
	fallback: "",
});

export const listenBrainzURL = storage.defineItem<string>("local:listenBrainzURL", {
	fallback: "https://api.listenbrainz.org/1"
});

export const listenBrainzUsername = storage.defineItem<string>("local:listenBrainzUsername", {
	fallback: ""
})

export const scrobble = storage.defineItem<boolean>("local:scrobble", {
	fallback: true
});
