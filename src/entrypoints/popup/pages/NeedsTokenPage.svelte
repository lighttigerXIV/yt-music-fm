<script lang="ts">
	import { browser } from "#imports";

	function openOptions() {
		browser.runtime.openOptionsPage();
	}
</script>

<div class="p-6 min-w-[480px] flex flex-col items-center">
	<div>
		<p class="ml-2">A token is needed for the scrobble.</p>

		<div class="mt-1"></div>

		<button
			class="bg-red text-n0 hover:brightness-95 p-3 pl-4 pr-4 rounded-full w-full"
			onclick={() => openOptions()}>Open Settings</button
		>
	</div>
</div>
