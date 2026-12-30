<script lang="ts">
	import { formTitle, inputsStore, updateFormTitle } from '../../store/store';
	import CheckBoxField from '../Fields/CheckBoxField.svelte';
	import InputField from '../Fields/InputField.svelte';
	import ListvaluesField from '../Fields/ListvaluesField.svelte';
	import RadioField from '../Fields/RadioField.svelte';
	import SelectField from '../Fields/SelectField.svelte';
	import TextAreaField from '../Fields/TextAreaField.svelte';
	import WebsiteField from '../Fields/WebsiteField.svelte';
	import TabTitle from '../TabTilte/TabTitle.svelte';
	import PreviewWrapper from '../Wrapper/PreviewWrapper.svelte';
	import Clear from '../Clear/Clear.svelte';

	function getPopUpComponent(type: string) {
		switch (type) {
			case 'input':
				return InputField;
			case 'textarea':
				return TextAreaField;
			case 'select':
				return SelectField;
			case 'checkbox':
				return CheckBoxField;
			case 'radio':
				return RadioField;
			case 'website':
				return WebsiteField;
			case 'list':
				return ListvaluesField;
			default:
				return null;
		}
	}
</script>

<div class="shell workspace workspace-narrow">
	<TabTitle
		title="Preview"
		description="Name your form, arrange fields, and edit their settings."
	/>

	<div class="panel flex flex-wrap items-end gap-3 p-4">
		<div class="min-w-0 flex-1 basis-48">
			<label for="form-title" class="text-sm font-semibold">Form title</label>
			<input
				id="form-title"
				class="input mt-2"
				type="text"
				placeholder="Enter a title"
				value={$formTitle}
				oninput={(event) => updateFormTitle(event.currentTarget.value)}
			/>
		</div>
		<Clear />
	</div>

	<section aria-labelledby="fields-heading">
		<h2 id="fields-heading" class="section-heading">Fields ({$inputsStore.length})</h2>
		{#if $inputsStore.length > 0}
			<div class="space-y-3">
				{#each $inputsStore as input (input.id)}
					<PreviewWrapper type={input.component} id={input.id} attributes={input.attributes}>
						{@const FieldComponent = getPopUpComponent(input.component)}
						{#if FieldComponent}
							<FieldComponent id={input.id} isSubmitted={false} />
						{/if}
					</PreviewWrapper>
				{/each}
			</div>
		{:else}
			<p class="panel empty-state">Add fields from the Components tab to preview them here.</p>
		{/if}
	</section>
</div>
