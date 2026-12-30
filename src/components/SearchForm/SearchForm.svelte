<script lang="ts">
	import { goto } from '$app/navigation';
	import { db } from '$lib/firebase/firebase';
	import { getToastStore } from '@skeletonlabs/skeleton';
	import { doc, getDoc } from 'firebase/firestore';
	import { toastConfig } from '../../utils/validation';

	let searchText = $state('');
	const toastStore = getToastStore();

	async function handleSearch(event: SubmitEvent) {
		event.preventDefault();
		const id = searchText.trim();
		if (!id) return;

		if (!db) {
			toastStore.trigger(toastConfig('Set up Firebase to open saved forms.', 'info'));
			return;
		}

		try {
			const formSnap = await getDoc(doc(db, 'forms', id));
			if (formSnap.exists()) {
				await goto(`/${formSnap.id}`);
			} else {
				toastStore.trigger(toastConfig('No form found for this ID.', 'error'));
			}
		} catch (error) {
			console.error('Error searching forms:', error);
			toastStore.trigger(toastConfig('Could not search for this form.', 'error'));
		}
	}
</script>

<form onsubmit={handleSearch}>
	<label for="searchInput" class="text-sm font-semibold">Find by form ID</label>
	<div class="mt-2 flex items-center gap-2">
		<input
			id="searchInput"
			type="text"
			class="input"
			placeholder="Form ID"
			bind:value={searchText}
			required
		/>
		<button class="variant-filled-primary btn btn-sm" type="submit">Search</button>
	</div>
</form>
