<script lang="ts">
	let {
		checked = $bindable(false),
		onchange,
	}: {
		checked?: boolean;
		onchange?: (value: boolean) => void;
	} = $props();

	let animate = $state(false);

	function toggle() {
		animate = true;
		checked = !checked;
		onchange?.(checked);
	}
</script>

<div class="flex items-center justify-between gap-4">
	<button
		type="button"
		role="switch"
		aria-label="toggle"
		aria-checked={checked}
		onclick={toggle}
		class="relative h-6 w-11 shrink-0 cursor-pointer rounded-full {animate
			? 'transition-colors'
			: ''} {checked ? 'bg-red' : 'bg-n4'}"
	>
		<span
			class="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-t0 {animate
				? 'transition-transform'
				: ''} {checked ? 'translate-x-5' : ''}"
		></span>
	</button>
</div>
