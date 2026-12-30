<script lang="ts">
	import { CodeBlock, getToastStore } from '@skeletonlabs/skeleton';
	import { db } from '$lib/firebase/firebase';
	import {
		createdUrlsInSession,
		exportDataJSON,
		formTitle,
		inputsStore,
		storeInDB
	} from '../../store/store';
	import { toastConfig } from '../../utils/validation';
	import CheckBoxField from '../Fields/CheckBoxField.svelte';
	import InputField from '../Fields/InputField.svelte';
	import ListvaluesField from '../Fields/ListvaluesField.svelte';
	import RadioField from '../Fields/RadioField.svelte';
	import SelectField from '../Fields/SelectField.svelte';
	import TextAreaField from '../Fields/TextAreaField.svelte';
	import WebsiteField from '../Fields/WebsiteField.svelte';
	import TabTitle from '../TabTilte/TabTitle.svelte';
	import EmailAsk from '../EmailAsk/EmailAsk.svelte';

	let creating = $state(false);
	const toastStore = getToastStore();

	const createForm = async () => {
		if (!db) {
			toastStore.trigger(toastConfig('Set up Firebase to create a shareable form link.', 'info'));
			return;
		}

		creating = true;
		const response = await storeInDB();

		if (response === 'Title Error') {
			toastStore.trigger(toastConfig('You must set a Title for this Form', 'error'));
		} else if (response) {
			toastStore.trigger(toastConfig('Your form has been created', 'success'));
		}

		creating = false;
	};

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
		title="Form"
		description="Review your form, export it as JSON, or create a link to share."
	/>

	{#if $inputsStore.length > 0}
		<div class="panel space-y-6 p-4 sm:p-6">
			<h2 class="section-heading">{$formTitle || 'Untitled form'}</h2>
			{#each $inputsStore as input (input.id)}
				{@const FieldComponent = getPopUpComponent(input.component)}
				{#if FieldComponent}
					<FieldComponent id={input.id} isSubmitted={false} />
				{/if}
			{/each}
		</div>
	{:else}
		<p class="panel empty-state">
			Add fields from the Components tab to see the finished form here.
		</p>
	{/if}

	<section class="panel grid gap-4 p-4" aria-labelledby="share-heading">
		<div>
			<h2 id="share-heading" class="section-heading">Share or export</h2>
			<p class="text-sm text-[var(--muted)]">
				Create a separate link for each recipient. Keep each link to view the submission later.
			</p>
		</div>
		<EmailAsk />
		<div class="flex flex-wrap justify-end gap-2">
			<button class="variant-outline-primary btn" type="button" onclick={exportDataJSON}
				>Export JSON</button
			>
			<button
				class="variant-filled-primary btn"
				type="button"
				onclick={createForm}
				disabled={creating}
			>
				{creating ? 'Creating link…' : 'Create link'}
			</button>
		</div>
	</section>

	{#if $createdUrlsInSession.length > 0}
		<section aria-labelledby="links-heading">
			<h2 id="links-heading" class="section-heading">Links created this session</h2>
			<ul class="space-y-2">
				{#each $createdUrlsInSession as savedUrl (savedUrl.id)}
					<li>
						<CodeBlock
							language={savedUrl.title}
							code={savedUrl.url}
							shadow="shadow-none"
							buttonCopied="Copied"
						/>
					</li>
				{/each}
			</ul>
		</section>
	{/if}
</div>
