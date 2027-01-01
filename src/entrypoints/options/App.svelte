<script lang="ts">
	import Toggle from "@/lib/components/Toggle.svelte";
	import {
		token,
		listenBrainzURL,
		listenBrainzUsername,
		scrobble,
	} from "@/lib/settings";
	import EyeIcon from "@/lib/svgs/eye.svg?component";
	import ClosedEyeIcon from "@/lib/svgs/eye_closed.svg?component";
	import Logo from "@/lib/svgs/logo.svg?component";

	let tokenValue = $state("");
	let listenBrainzURLValue = $state("");
	let listenBrainzUsernameValue = $state("");
	let scrobbleValue = $state(true);

	let showToken = $state(false);

	onMount(() => {
		token.getValue().then((v) => (tokenValue = v));
		scrobble.getValue().then((v) => (scrobbleValue = v));
		listenBrainzURL.getValue().then((v) => (listenBrainzURLValue = v));
		listenBrainzUsername
			.getValue()
			.then((v) => (listenBrainzUsernameValue = v));

		const unwatchScrobble = scrobble.watch((v) => (scrobbleValue = v));

		return () => {
			unwatchScrobble();
		};
	});

	function setToken() {
		token.setValue(tokenValue);
	}

	function setScrobble() {
		scrobble.setValue(scrobbleValue);
	}

	function setListenBrainzURL() {
		listenBrainzURL.setValue(listenBrainzURLValue);
	}

	function setListenBrainzUsername() {
		listenBrainzUsername.setValue(listenBrainzUsernameValue);
	}

	function toggleShowToken() {
		showToken = !showToken;
	}
</script>

<div class="h-screen w-screen bg-n2 text-t0 p-6 items-center flex flex-col">
	<div class="max-w-160 w-full">
		<div class="flex flex-col justify-center items-center">
		<Logo class="h-20 w-fit"/>
		<p class="mt-2 text-2xl">YouTube Music Sync</p>
		</div>

		<div class="mt-4"></div>

		<div class="bg-n3 p-4 rounded-t-4xl rounded-b-sm">
			<p class="text-lg font-medium">ListenBrainz Token</p>
			<p class="text-t1">
				The API token. Available at <a
					class="hover:underline font-semibold"
					href="https://listenbrainz.org/settings/"
					target="_blank">https://listenbrainz.org/settings/</a
				>
			</p>
			<div class="mt-2"></div>
			<div class="flex">
				<input
					class="rounded-full flex-1 p-4 bg-n1 text-center"
					type={showToken ? "text" : "password"}
					bind:value={tokenValue}
					onchange={() => setToken()}
				/>
				<div class="mr-2"></div>
				<button
					class="rounded-full p-4 hover:bg-n4 bg-n1 cursor-pointer"
					onclick={() => toggleShowToken()}
				>
					{#if showToken}
						<ClosedEyeIcon class="w-6 h-6"></ClosedEyeIcon>
					{:else}
						<EyeIcon class="w-6 h-6"></EyeIcon>
					{/if}
				</button>
			</div>
		</div>

		<div class="mt-1"></div>

		<div class="bg-n3 p-4 rounded-sm rounded-b-sm">
			<p class="text-lg font-medium">ListenBrainz URL</p>
			<p class="text-t1">The ListenBrainz api instance url</p>
			<div class="mt-2"></div>
			<div class="flex">
				<input
					class="rounded-full flex-1 p-4 bg-n1 text-center"
					type="text"
					bind:value={listenBrainzURLValue}
					onchange={() => setListenBrainzURL()}
				/>
			</div>
		</div>

		<div class="mt-1"></div>

		<div class="bg-n3 p-4 rounded-sm rounded-b-sm">
			<p class="text-lg font-medium">ListenBrainz Username</p>
			<p class="text-t1">
				Your Listenbrainz username. It's used to get the listening
				history
			</p>
			<div class="mt-2"></div>
			<div class="flex">
				<input
					class="rounded-full flex-1 p-4 bg-n1 text-center"
					type="text"
					bind:value={listenBrainzUsernameValue}
					onchange={() => setListenBrainzUsername()}
				/>
			</div>
		</div>

		<div class="mt-1"></div>

		<div class="bg-n3 p-4 rounded-t-sm rounded-b-4xl flex">
			<div class="flex-1">
				<p class="text-lg font-medium">Scrobble</p>
				<p class="text-t1">Enable Scrobbling</p>
			</div>
			<div class="mt-2"></div>
			<Toggle
				bind:checked={scrobbleValue}
				onchange={() => setScrobble()}
			/>
		</div>
	</div>
</div>
