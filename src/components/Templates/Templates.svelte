<script lang="ts">
	import { getModalStore, getToastStore } from '@skeletonlabs/skeleton';
	import { IconArrowUpRight, IconBriefcase, IconDoor } from '@tabler/icons-svelte';
	import { importDataJson } from '../../store/store';
	import jobApplication from '../../utils/templates/BaiscForm1.json';
	import hotelReservation from '../../utils/templates/BasicForm2.json';
	import type { Field } from '../../utils/types';
	import { toastConfig } from '../../utils/validation';

	const templates = [
		{
			...jobApplication,
			name: 'Job application',
			description: 'Contact details, work experience, and skills.',
			icon: IconBriefcase
		},
		{
			...hotelReservation,
			name: 'Hotel reservation',
			description: 'Guest details, room preferences, and special requests.',
			icon: IconDoor
		}
	];
	const toastStore = getToastStore();
	const modalStore = getModalStore();

	function chooseTemplate(data: Field[]) {
		modalStore.trigger({
			type: 'confirm',
			title: 'Use this template?',
			body: 'The template will replace the fields in your current form.',
			buttonTextConfirm: 'Use template',
			response: (confirmed: boolean) => {
				if (!confirmed) return;
				importDataJson(data);
				toastStore.trigger(
					toastConfig('Template loaded. Open Preview to edit its fields.', 'success')
				);
			}
		});
	}
</script>

<section class="templates" aria-labelledby="templates-heading">
	<h2 id="templates-heading" class="section-heading">Templates</h2>
	<div class="template-grid">
		{#each templates as { name, description, data, icon: Icon } (name)}
			<button
				type="button"
				class="panel template-tile"
				onclick={() => chooseTemplate(data as Field[])}
			>
				<span class="template-icon"><Icon size={26} stroke={1.65} aria-hidden="true" /></span>
				<span class="template-arrow"
					><IconArrowUpRight size={18} stroke={1.75} aria-hidden="true" /></span
				>
				<strong>{name}</strong>
				<span class="description">{description}</span>
			</button>
		{/each}
	</div>
</section>

<style>
	.templates {
		display: grid;
		grid-template-rows: auto 1fr;
	}

	.template-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.875rem;
	}

	.template-tile {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		grid-template-rows: auto auto 1fr;
		gap: 0.5rem;
		min-height: 12rem;
		padding: 1rem;
		text-align: left;
	}

	.template-tile:hover {
		border-color: var(--accent-ink);
		background: var(--accent-soft);
	}

	.template-icon {
		display: grid;
		width: 3rem;
		height: 3rem;
		place-items: center;
		margin-bottom: 0.75rem;
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.template-tile:nth-child(2) .template-icon {
		background: var(--mint-soft);
		color: var(--mint-ink);
	}

	.template-arrow,
	.description {
		color: var(--muted);
	}

	.template-tile strong,
	.description {
		grid-column: 1 / -1;
	}

	.template-tile strong {
		font-size: 1.125rem;
		font-weight: 650;
		line-height: 1.2;
	}

	.description {
		font-size: 0.875rem;
		line-height: 1.5;
	}

	@media (max-width: 26rem) {
		.template-grid {
			grid-template-columns: 1fr;
		}

		.template-tile {
			min-height: auto;
		}
	}
</style>
