<script lang="ts">
    import { getListeningHistory, type Track } from "@/lib/api/listenbrainz";
    import NoteIcon from "@/lib/svgs/note.svg?component";
    import BackIcon from "@/lib/svgs/arrow_left.svg?component";
    import { listenBrainzUsername } from "@/lib/settings";

    let { onbackclick } = $props();
    let loading = $state(true);
    let tracks = $state<Track[]>([]);
    let listenBrainzUsernameValue = $state("");

    onMount(async () => {
        listenBrainzUsername
            .getValue()
            .then((v) => (listenBrainzUsernameValue = v));


        loading = false;

        if (listenBrainzUsernameValue.trim() === "")
            return

        tracks = await getListeningHistory();
    });
</script>

<div class="p-6 min-w-120 max-w-120">
    <button
        class="bg-n3 hover:bg-n4 rounded-full p-3"
        onclick={() => onbackclick()}
    >
        <BackIcon class="w-6 h-6" />
    </button>

    <div class="mt-2"></div>

    {#if loading}
        <p>Loading ...</p>
    {:else if listenBrainzUsernameValue.trim() === ""}
        <p>No username. Please add one in settings.</p>
    {:else}
        <div class="space-y-1 w-full">
            {#each tracks as track}
                <div class="p-1 flex items-center w-full">
                    {#if track.coverURL}
                        <img
                            src={track.coverURL}
                            alt="Cover"
                            class="h-20 w-20 rounded-sm"
                        />
                    {:else}
                        <div
                            class="h-20 w-20 rounded-sm flex items-center justify-center bg-n2"
                        >
                            <NoteIcon class="h-10 w-10" />
                        </div>
                    {/if}

                    <div class="w-4"></div>

                    <div>
                        <p
                            class="text-[1rem] font-semibold text-ellipsis line-clamp-1"
                        >
                            {track.name}
                        </p>
                        <p class="text-[0.9rem] text-ellipsis line-clamp-2">
                            {track.artist}{track.album
                                ? ` - ${track.album}`
                                : ""}
                        </p>
                        <p class="text-[0.9rem]">{track.date}</p>
                    </div>
                </div>
            {/each}
        </div>
    {/if}
</div>
