<script lang="ts">
	import type { Component } from 'svelte';
	import { IconArrowDown, IconArrowUp, IconX } from '@tabler/icons-svelte';
	import { moveInput, removeInput } from '../../store/store';
	import type { Attribute } from '../../utils/types';
	import CheckboxPopup from '../PopUps/CheckboxPopup.svelte';
	import InputPopup from '../PopUps/InputPopup.svelte';
	import ListvaluesPopup from '../PopUps/ListvaluesPopup.svelte';
	import RadioPopup from '../PopUps/RadioPopup.svelte';
	import SelectPopup from '../PopUps/SelectPopup.svelte';
	import TextAreaPopup from '../PopUps/TextAreaPopup.svelte';
	import WebsitePopup from '../PopUps/WebsitePopup.svelte';

	interface Props {
		id: string;
		type: string;
		attributes: Attribute;
		children?: import('svelte').Snippet;
	}

	let { id, type, attributes, children }: Props = $props();

	const popups: Record<string, Component<{ target?: string; attributes: Attribute }> | undefined> =
		{
			input: InputPopup,
			textarea: TextAreaPopup,
			select: SelectPopup,
			radio: RadioPopup,
			checkbox: CheckboxPopup,
			website: WebsitePopup,
			list: ListvaluesPopup
		};

	const PopUpComponent = $derived(Object.hasOwn(popups, type) ? popups[type] : undefined);
</script>

<div class="panel">
	<div class="field-toolbar">
		<h3>{type}</h3>
		<div class="flex items-center gap-1">
			<button
				type="button"
				class="btn-icon btn-icon-sm"
				aria-label="Move field up"
				onclick={() => moveInput(id, 'up')}
			>
				<IconArrowUp size={17} aria-hidden="true" />
			</button>
			<button
				type="button"
				class="btn-icon btn-icon-sm"
				aria-label="Move field down"
				onclick={() => moveInput(id, 'down')}
			>
				<IconArrowDown size={17} aria-hidden="true" />
			</button>
			{#if PopUpComponent}
				<PopUpComponent target={id} {attributes} />
			{/if}
			<button
				type="button"
				class="btn-icon btn-icon-sm"
				aria-label="Remove field"
				onclick={() => removeInput(id)}
			>
				<IconX size={17} aria-hidden="true" />
			</button>
		</div>
	</div>
	<div class="p-4">
		{@render children?.()}
	</div>
</div>

<style>
	.field-toolbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		border-bottom: 1px solid var(--line);
		background: var(--surface);
		padding: 0.45rem 0.75rem;
	}

	.field-toolbar h3 {
		font-size: 0.875rem;
		font-weight: 650;
		text-transform: capitalize;
	}
</style>
