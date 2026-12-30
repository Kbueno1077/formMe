<script lang="ts">
	import { popup, type PopupSettings } from '@skeletonlabs/skeleton';
	import { IconAdjustmentsHorizontal } from '@tabler/icons-svelte';
	import { handleUpdateAttributes, updateInputAttributes } from '../../store/store';
	import type { Attribute } from '../../utils/types';

	interface Props {
		target?: string;
		attributes: Attribute;
	}

	let { target = 'Some', attributes }: Props = $props();

	const popupFeatured: PopupSettings = {
		event: 'click',
		target: target,
		placement: 'bottom'
	};

	function handleUpdate(e: Event) {
		handleUpdateAttributes(target, attributes, e);
	}
</script>

<button
	type="button"
	class="btn-icon btn-icon-sm"
	aria-label="Field settings"
	use:popup={popupFeatured}><IconAdjustmentsHorizontal size={17} aria-hidden="true" /></button
>
<div class="card z-50 p-4" data-popup={target}>
	<div class="space-y-2">
		<div class="flex items-center gap-2">
			<input
				class="input"
				type="text"
				name="placeholder"
				placeholder="Placeholder"
				disabled={!attributes.withPlaceholder}
				value={attributes.placeholder ?? ''}
				onchange={handleUpdate}
			/>
			<input
				class="checkbox"
				type="checkbox"
				name="withPlaceholder"
				checked={attributes.withPlaceholder ?? false}
				onchange={handleUpdate}
			/>
		</div>

		<div class="flex items-center gap-2">
			<input
				class="input"
				type="text"
				name="label"
				placeholder="Label"
				disabled={!attributes.withLabel}
				value={attributes.label ?? ''}
				onchange={handleUpdate}
			/>
			<input
				class="checkbox"
				type="checkbox"
				name="withLabel"
				checked={attributes.withLabel ?? false}
				onchange={handleUpdate}
			/>
		</div>

		<div class="flex items-center gap-2">
			<input
				class="input"
				type="text"
				name="errorMessage"
				placeholder="Error Message"
				disabled={!attributes.withErrorMessage}
				value={attributes.errorMessage ?? ''}
				onchange={handleUpdate}
			/>
			<input
				class="checkbox"
				type="checkbox"
				name="withErrorMessage"
				checked={attributes.withErrorMessage ?? false}
				onchange={handleUpdate}
			/>
		</div>

		<div class="flex items-center gap-2">
			<input
				class="input"
				type="number"
				name="rows"
				placeholder="Rows"
				value={attributes.rows ?? '3'}
				onchange={handleUpdate}
			/>
		</div>

		<div class="flex items-center justify-end gap-2">
			<span>Is Required *</span>
			<input
				class="checkbox"
				type="checkbox"
				name="required"
				checked={attributes.required ?? false}
				onchange={handleUpdate}
			/>
		</div>
	</div>

	<div class="bg-surface-100-800-token arrow"></div>
</div>
