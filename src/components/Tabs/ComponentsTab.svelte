<script lang="ts">
	import { getToastStore, InputChip } from '@skeletonlabs/skeleton';
	import { addInput } from '../../store/store';
	import type { Attribute } from '../../utils/types';
	import { toastConfig } from '../../utils/validation';
	import AddButton from '../AddButton/AddButton.svelte';
	import TabTitle from '../TabTilte/TabTitle.svelte';

	let list = $state(['Example', 'Another value']);
	const toastStore = getToastStore();

	function addField(title: string, kind: string, attributes: Attribute) {
		addInput(kind, attributes);
		const toast = toastConfig(`${title} added.`, 'success');
		toastStore.trigger({
			...toast,
			classes: `${toast.classes} toast-field-added`,
			timeout: 2500,
			hideDismiss: true
		});
	}
</script>

{#snippet card(
	title: string,
	kind: string,
	attributes: Attribute,
	sample: import('svelte').Snippet
)}
	<section class="panel field-tile">
		<div class="field-header">
			<h2>{title}</h2>
			<AddButton label={title} onAddClick={() => addField(title, kind, attributes)} />
		</div>
		<div class="field-sample">
			{@render sample()}
		</div>
	</section>
{/snippet}

<div class="shell workspace">
	<TabTitle title="Components" description="Choose the fields you want to add to your form." />

	<div class="field-grid">
		{#snippet textInput()}
			<input class="input" placeholder="Short answer" aria-label="Example short answer" disabled />
			<p class="sample-note">Text, email, password, number, or date</p>
		{/snippet}
		{@render card('Input', 'input', { type: 'text' }, textInput)}

		{#snippet selectInput()}
			<select class="select" aria-label="Example dropdown" disabled>
				<option>Option 1</option>
				<option>Option 2</option>
			</select>
		{/snippet}
		{@render card('Dropdown', 'select', { options: [] }, selectInput)}

		{#snippet textArea()}
			<textarea
				class="textarea"
				rows="2"
				placeholder="Long answer"
				aria-label="Example long answer"
				disabled
			></textarea>
		{/snippet}
		{@render card('Text area', 'textarea', {}, textArea)}

		{#snippet checkboxes()}
			<label class="sample-option"
				><input class="checkbox" type="checkbox" checked disabled /> Option 1</label
			>
			<label class="sample-option"
				><input class="checkbox" type="checkbox" disabled /> Option 2</label
			>
		{/snippet}
		{@render card('Checkboxes', 'checkbox', {}, checkboxes)}

		{#snippet radioButtons()}
			<label class="sample-option"
				><input class="radio" type="radio" name="example-radio" checked disabled /> Option 1</label
			>
			<label class="sample-option"
				><input class="radio" type="radio" name="example-radio" disabled /> Option 2</label
			>
		{/snippet}
		{@render card('Radio buttons', 'radio', {}, radioButtons)}

		{#snippet websiteInput()}
			<div class="input-group input-group-divider grid-cols-[auto_1fr]">
				<div class="input-group-shim">https://</div>
				<input type="text" placeholder="example.com" aria-label="Example website" disabled />
			</div>
		{/snippet}
		{@render card('Website', 'website', {}, websiteInput)}

		{#snippet listInput()}
			<InputChip bind:value={list} name="chips" placeholder="Enter a value" disabled />
		{/snippet}
		{@render card('List of values', 'list', { options: [] }, listInput)}
	</div>
</div>

<style>
	.field-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
		gap: 0.875rem;
	}

	.field-tile {
		min-width: 0;
	}

	.field-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.65rem 0.85rem;
		border-bottom: 1px solid var(--line);
		background: var(--surface);
	}

	.field-header h2 {
		font-weight: 650;
	}

	.field-sample {
		display: grid;
		align-content: start;
		gap: 0.5rem;
		padding: 0.85rem;
	}

	.sample-note,
	.sample-option {
		color: var(--muted);
		font-size: 0.875rem;
	}

	.sample-option {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
</style>
