<script lang="ts">
	import { token, scrobble } from "@/lib/settings";
	import NeedsTokenPage from "./pages/NeedsTokenPage.svelte";
	import NowPlaying from "./pages/NowPlaying.svelte";
	import HistoryPage from "./pages/HistoryPage.svelte";

	let tokenValue = $state("");
	let scrobbleValue = $state(true);

	let page = $derived(
		tokenValue === undefined
			? "loading"
			: tokenValue.trim() === ""
				? "needs_token"
				: "now_playing",
	);

	onMount(() => {
		token.getValue().then((v) => (tokenValue = v));
		scrobble.getValue().then((v) => (scrobbleValue = v));

		const unwatchToken = token.watch((v) => {
			tokenValue = v;
		});

		const unwatchScrobble = scrobble.watch((v) => (scrobbleValue = v));

		return () => {
			unwatchToken();
			unwatchScrobble();
		};
	});
</script>

<main class="bg-n2 text-t0">
	{#if page === "needs_token"}
		<NeedsTokenPage />
	{:else if page === "now_playing"}
		<NowPlaying
			onHistoryClick={() => {
				page = "history";
			}}
		/>
	{:else if page === "history"}
		<HistoryPage
			onbackclick={() => {
				page = "now_playing";
			}}
		/>
	{/if}
</main>
