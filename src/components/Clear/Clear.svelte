<script lang="ts">
	import { getModalStore, getToastStore } from '@skeletonlabs/skeleton';
	import { toastConfig } from '../../utils/validation';
	import { clearAllInputs } from '../../store/store';

	const toastStore = getToastStore();
	const modalStore = getModalStore();

	const confirmModal = {
		type: 'confirm' as const,
		title: 'Clear this form?',
		body: 'This will remove the title and all fields from your current form.',
		buttonTextConfirm: 'Clear form',
		buttonTextCancel: 'Cancel',
		response: (r: boolean) => {
			if (r) {
				clearAll();
			}
		}
	};

	function triggerConfirm() {
		modalStore.trigger(confirmModal);
	}

	function clearAll() {
		clearAllInputs();
		toastStore.trigger(toastConfig('Preview cleared', 'success'));
	}
</script>

<button type="button" class="variant-outline-error btn btn-sm" onclick={triggerConfirm}>
	Clear form
</button>
