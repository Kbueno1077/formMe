<script lang="ts">
	import { IconPlus } from '@tabler/icons-svelte';

	let { label, onAddClick }: { label: string; onAddClick: () => void } = $props();
</script>

<button
	type="button"
	class="variant-outline-primary btn btn-sm"
	aria-label="Add {label}"
	onclick={onAddClick}
>
	<IconPlus size={15} stroke={2} aria-hidden="true" />
	Add
</button>

<style>
	button {
		gap: 0.35rem;
	}
</style>
