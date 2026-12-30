<script lang="ts">
	import { FileDropzone } from '@skeletonlabs/skeleton';
	import { IconUpload } from '@tabler/icons-svelte';
	import { importDataJson } from '../../store/store';
	import Loader from '../Loader/Loader.svelte';
	import { toastConfig, validateImportedJson } from '../../utils/validation';
	import { getToastStore } from '@skeletonlabs/skeleton';

	const toastStore = getToastStore();

	let isLoading = $state(false);
	let errorMessage = $state('');

	function onChangeHandler(event: Event) {
		isLoading = true;
		errorMessage = '';

		const target = event.target as HTMLInputElement;
		const uploadedFile = target.files ? target.files[0] : null;

		if (!uploadedFile) {
			isLoading = false;
			errorMessage = 'No file selected.';
			return;
		}

		const reader = new FileReader();
		reader.onload = function (event: ProgressEvent<FileReader>) {
			try {
				const fileContent = event.target?.result;
				if (fileContent) {
					if (typeof fileContent === 'string') {
						const jsonData = JSON.parse(fileContent);
						const isValid = validateImportedJson(jsonData);

						if (isValid) {
							importDataJson(jsonData);

							toastStore.trigger(toastConfig('Your file was successfully imported.', 'success'));
						} else throw new Error();
					}
				}
				isLoading = false;
			} catch (error) {
				isLoading = false;
				errorMessage = 'Error loading file or invalid JSON format.';

				toastStore.trigger(toastConfig('Error loading file or invalid JSON format.', 'error'));
			}
		};
		reader.readAsText(uploadedFile);
	}
</script>

<FileDropzone
	name="files"
	accept=".json,application/json"
	aria-label="Import a JSON form"
	border="border border-dashed"
	padding="p-3"
	slotLead="mb-1"
	onchange={onChangeHandler}
>
	{#snippet lead()}
		{#if !isLoading}
			<span class="flex justify-center"
				><IconUpload size={20} stroke={1.75} aria-hidden="true" /></span
			>
		{/if}
	{/snippet}

	{#snippet message()}
		{#if isLoading}
			<Loader />
			<p class="text-sm" role="status">Reading file…</p>
		{:else}
			<strong class="text-sm">Import JSON</strong>
		{/if}
	{/snippet}
	{#snippet meta()}
		{#if errorMessage}
			<p>{errorMessage}</p>
		{:else if !isLoading}
			<p>Choose a file or drop it here to replace your current fields.</p>
		{/if}
	{/snippet}
</FileDropzone>
