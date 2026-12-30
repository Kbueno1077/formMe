<script lang="ts">
	import { getInputAttributes, getInputValue } from '../../store/store';
	import type { Attribute, InputValueType } from '../../utils/types';

	interface Props {
		id: string;
		isSubmitted: boolean;
	}

	let { id, isSubmitted }: Props = $props();
	let attributes: Attribute | undefined = $state(undefined);
	let inputValue: InputValueType | undefined = $state(undefined);
	let options: any[] | undefined = $state();
	let optionsChecked: any[] | undefined = $state();
	let hasError = $state(false);

	$effect(() => {
		const attributesStore = getInputAttributes(id);
		const valueStore = getInputValue(id);

		attributesStore.subscribe((value) => {
			attributes = value;
		});

		valueStore.subscribe((value: any) => {
			inputValue = value;
		});
	});

	$effect(() => {
		options = attributes?.options ?? [];

		if (inputValue?.value) {
			optionsChecked = inputValue.value.split(',').map((option: string) => option.trim());
		}
	});

	function validateInput() {
		const selectedOption = document.querySelector(`input[name="rbName_${id}"]:checked`);
		if (attributes?.required && !selectedOption) {
			hasError = true;
			return;
		}
		hasError = false;
	}
</script>

<fieldset class="form-control min-w-0 space-y-2">
	{#if attributes?.label}
		<legend class="label text-xl font-bold">{attributes.label}</legend>
	{/if}

	<div class="space-y-2">
		{#each options ?? [] as option (option)}
			<label class="flex items-center space-x-2">
				<input
					{...attributes}
					class={`radio ${hasError ? 'radio-error' : ''}`}
					type="radio"
					id={`rb_${id}_${option}`}
					name={`rbName_${id}`}
					value={option}
					checked={inputValue && optionsChecked?.includes(option)}
					onchange={validateInput}
					disabled={isSubmitted || attributes?.disabled}
				/>
				<span>{option}</span>
			</label>
		{:else}
			<p class="text-sm text-[var(--muted)]">No options added</p>
		{/each}
	</div>

	{#if hasError && attributes?.errorMessage}
		<span class="error-message" id="error-message">{attributes.errorMessage}</span>
	{/if}
</fieldset>
