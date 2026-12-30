<script lang="ts">
	import { page } from '$app/stores';
	import { db } from '$lib/firebase/firebase';
	import { getToastStore } from '@skeletonlabs/skeleton';
	import { doc, getDoc, updateDoc } from 'firebase/firestore';
	import CheckBoxField from '../../components/Fields/CheckBoxField.svelte';
	import InputField from '../../components/Fields/InputField.svelte';
	import ListvaluesField from '../../components/Fields/ListvaluesField.svelte';
	import RadioField from '../../components/Fields/RadioField.svelte';
	import SelectField from '../../components/Fields/SelectField.svelte';
	import TextAreaField from '../../components/Fields/TextAreaField.svelte';
	import WebsiteField from '../../components/Fields/WebsiteField.svelte';
	import Loader from '../../components/Loader/Loader.svelte';
	import TabTitle from '../../components/TabTilte/TabTitle.svelte';
	import {
		extractValues,
		importDataFirestore,
		importDataValuesFirestore,
		inputsStore
	} from '../../store/store';
	import { toastConfig } from '../../utils/validation';
	import { goto } from '$app/navigation';

	const toastStore = getToastStore();

	let formId = $page.params.formId;

	let loading = $state(Boolean(db));
	let loadError = $state('');
	let title = $state('');
	let isSubmitted = $state(false);
	let email = $state('');

	async function fetchFormData() {
		if (!db) return;

		try {
			loading = true;
			loadError = '';

			const formRef = doc(db, 'forms', formId);
			const formSnap = await getDoc(formRef);

			if (formSnap.exists()) {
				title = formSnap.get('title');
				importDataFirestore(formSnap.get('inputs'));
				isSubmitted = formSnap.get('submitted') ?? false;
				email = formSnap.get('email') ?? null;

				if (isSubmitted) {
					importDataValuesFirestore(formSnap.get('inputValues'));
				}
			} else {
				loadError = 'Form not found.';
			}
		} catch (err) {
			console.error('Error fetching form:', err);
			loadError = 'Could not load this form.';
		} finally {
			loading = false;
		}
	}

	async function markFormAsSubmitted(event: SubmitEvent) {
		event.preventDefault();
		if (!db) return;

		try {
			const inputValues = extractValues();
			const formRef = doc(db, 'forms', formId);
			await updateDoc(formRef, { submitted: true, inputValues });

			toastStore.trigger(toastConfig('Your Form has been submitted', 'success'));

			if (email) {
				try {
					const response = await fetch('/api/send-email', {
						method: 'POST',
						headers: {
							'Content-Type': 'application/json'
						},
						body: JSON.stringify({ to: email, formUrl: `${window.location.href}${formId}` })
					});

					if (!response.ok) {
						const result = await response.json();
						throw new Error(result.error || 'Failed to send email');
					}

					toastStore.trigger(toastConfig('Email sent successfully', 'success'));
				} catch (err: any) {
					console.error('Error sending email:', err);
					toastStore.trigger(toastConfig(`Error sending email: ${err.message}`, 'error'));
				}
			}

			goto(`/`);
		} catch (err: any) {
			console.error('Error updating form:', err);
			toastStore.trigger(toastConfig(`Error updating form data: ${err.message}`, 'error'));
		}
	}

	$effect(() => {
		if (formId) fetchFormData();
	});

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
		title={title || 'Shared form'}
		description={isSubmitted ? 'This form has already been submitted.' : undefined}
	/>

	{#if !db}
		<p class="notice">Set up Firebase to open shared forms.</p>
	{:else if loading}
		<div class="panel empty-state" role="status">
			<Loader />
			<p class="mt-3">Loading form…</p>
		</div>
	{:else if loadError}
		<p class="notice">{loadError}</p>
	{:else if $inputsStore.length > 0}
		<form onsubmit={markFormAsSubmitted} class="panel space-y-6 p-4 sm:p-6">
			{#each $inputsStore as input (input.id)}
				{@const FieldComponent = getPopUpComponent(input.component)}
				{#if FieldComponent}
					<FieldComponent id={input.id} {isSubmitted} />
				{/if}
			{/each}

			{#if !isSubmitted}
				<div class="flex justify-end">
					<button type="submit" class="variant-filled-primary btn">Submit</button>
				</div>
			{/if}
		</form>
	{:else}
		<p class="panel empty-state">This form has no fields.</p>
	{/if}
</div>
