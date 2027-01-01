<script lang="ts">
	import { onMount } from "svelte";
	import { session, type Session } from "@/lib/session/session";
	import { scrobble } from "@/lib/settings";
	import PreviousIcon from "@/lib/svgs/previous.svg?component";
	import SkipIcon from "@/lib/svgs/skip.svg?component";
	import PlayIcon from "@/lib/svgs/play.svg?component";
	import PauseIcon from "@/lib/svgs/pause.svg?component";
	import PowerIcon from "@/lib/svgs/power.svg?component";
	import HistoryIcon from "@/lib/svgs/history.svg?component";
	import SettingsIcon from "@/lib/svgs/settings.svg?component";
	import Logo from "@/lib/svgs/logo.svg?component";

	let { onHistoryClick } = $props();

	let sessionValue = $state<Session | null>(null);
	let scrobbleValue = $state(false);

	onMount(() => {
		session.getValue().then((v) => (sessionValue = v));
		const unwatchTrack = session.watch((v) => (sessionValue = v));

		scrobble.getValue().then((v) => (scrobbleValue = v));
		const unwatchScrobble = scrobble.watch((v) => (scrobbleValue = v));

		return () => {
			unwatchTrack();
			unwatchScrobble();
		};
	});

	async function sendMessage(message: string) {
		const [tab] = await browser.tabs.query({
			url: "https://music.youtube.com/*",
		});

		if (tab?.id !== undefined)
			await browser.tabs.sendMessage(tab.id, {
				action: `yt_music_sync:${message}`,
			});
	}

	function toggleScrobble() {
		scrobble.setValue(!scrobbleValue);
	}

	function openOptions() {
		browser.runtime.openOptionsPage();
	}
</script>

{#if sessionValue}
	<div class="p-6 min-w-120">
		<div class="flex justify-between">
			<button
				class={`flex items-center p-3 pr-4 pl-4 rounded-full text-n0 hover:brightness-95 cursor-pointer ${scrobbleValue ? "bg-green" : "bg-red"}`}
				onclick={() => {
					toggleScrobble();
				}}
			>
				<PowerIcon class="h-6 w-6" />

				<div class="mr-1"></div>

				<p class="text-[0.9rem]">
					{scrobbleValue ? "Scrobbling" : "Not Scrobbling"}
				</p>
			</button>

			<div class="flex justify-center bg-n3 rounded-full">
				<button
					class="p-2 rounded-full hover:bg-n4 cursor-pointer"
					onclick={() => {
						sendMessage("previous");
					}}
				>
					<PreviousIcon class="h-8 w-8" />
				</button>

				<button
					class="p-2 rounded-full hover:bg-n4 cursor-pointer"
					onclick={() => {
						sendMessage("play_pause");
					}}
				>
					{#if sessionValue.playing}
						<PauseIcon class="h-8 w-8" />
					{:else}
						<PlayIcon class="h-8 w-8" />
					{/if}
				</button>

				<button
					class="p-2 rounded-full hover:bg-n4 cursor-pointer"
					onclick={() => {
						sendMessage("skip");
					}}
				>
					<SkipIcon class="h-8 w-8" />
				</button>
			</div>
		</div>

		<div class="mt-6"></div>

		<div class="flex justify-center">
			<div class="w-60 h-60 bg-n3">
				<img
					class="w-60 h-60 rounded-xs object-contain"
					src={sessionValue?.artwork}
					alt="track cover"
				/>
			</div>
		</div>

		<div class="mt-6"></div>

		<p class="font-semibold text-[1.2rem] line-clamp-2">
			{sessionValue?.title}
		</p>

		<div class="text-[1rem] line-clamp-2">
			{sessionValue?.artist}
			{#if sessionValue?.album}
				- {sessionValue?.album}
			{/if}
		</div>

		<div class="mt-2"></div>

		<div class="mt-2"></div>

		<div class="flex">
			<div class="ml-2"></div>

			<button
				class="flex items-center justify-center p-3 pr-4 pl-4 rounded-full bg-n3 hover:brightness-95 cursor-pointer flex-1"
				onclick={() => onHistoryClick()}
			>
				<HistoryIcon class="h-6 w-6" />
				<div class="mr-2"></div>
				<p>History</p>
			</button>

			<div class="ml-2"></div>

			<button
				class="flex flex-1 items-center justify-center p-3 pr-4 pl-4 rounded-full bg-n3 hover:brightness-95 cursor-pointer"
				onclick={() => openOptions()}
			>
				<SettingsIcon class="h-6 w-6" />
				<div class="mr-2"></div>
				<p>Settings</p>
			</button>
		</div>
	</div>
{:else}
	<div class="flex flex-col justify-center items-center p-6">
		<Logo class="h-20 w-fit" />
		<p class="mt-2 text-[1rem]">Nothing Track Playing</p>
	</div>
{/if}
