<script lang="ts">
	import { IconApps, IconEye, IconFileText, IconHome } from '@tabler/icons-svelte';
	import { inputsStore } from '../../store/store';
	import ComponentsTab from './ComponentsTab.svelte';
	import HomeTab from './HomeTab.svelte';
	import PreviewTab from './PreviewTab.svelte';
	import ResultTab from './ResultTab.svelte';

	const tabs = [
		{ id: 'home', label: 'Home', icon: IconHome },
		{ id: 'components', label: 'Components', icon: IconApps },
		{ id: 'preview', label: 'Preview', icon: IconEye },
		{ id: 'form', label: 'Form', icon: IconFileText }
	] as const;

	let activeTab = $state(0);

	function selectTab(index: number, moveFocus = false) {
		activeTab = index;
		if (moveFocus) document.getElementById(`builder-tab-${tabs[index].id}`)?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		let nextTab: number;
		switch (event.key) {
			case 'ArrowLeft':
				nextTab = (activeTab + tabs.length - 1) % tabs.length;
				break;
			case 'ArrowRight':
				nextTab = (activeTab + 1) % tabs.length;
				break;
			case 'Home':
				nextTab = 0;
				break;
			case 'End':
				nextTab = tabs.length - 1;
				break;
			default:
				return;
		}

		event.preventDefault();
		selectTab(nextTab, true);
	}
</script>

<div class="tab-bar">
	<div class="shell tab-strip" role="tablist" aria-label="Form builder">
		{#each tabs as { id, label, icon: Icon }, index (id)}
			<button
				id="builder-tab-{id}"
				type="button"
				role="tab"
				aria-controls="builder-panel-{id}"
				aria-selected={activeTab === index}
				aria-describedby={id === 'preview' ? 'preview-field-count' : undefined}
				tabindex={activeTab === index ? 0 : -1}
				onclick={() => selectTab(index)}
				onkeydown={handleKeydown}
			>
				<Icon size={18} stroke={1.75} aria-hidden="true" />
				<span class="tab-caption">
					{label}
					{#if id === 'preview'}
						<span class="field-count" aria-hidden="true">{$inputsStore.length}</span>
					{/if}
				</span>
			</button>
		{/each}
	</div>
	<span id="preview-field-count" hidden>
		{$inputsStore.length}
		{$inputsStore.length === 1 ? 'field' : 'fields'}
	</span>
</div>

{#each tabs as { id }, index (id)}
	<div
		id="builder-panel-{id}"
		role="tabpanel"
		aria-labelledby="builder-tab-{id}"
		tabindex="0"
		hidden={activeTab !== index}
	>
		{#if activeTab === index}
			{#if id === 'home'}
				<HomeTab onAddFields={() => selectTab(1, true)} />
			{:else if id === 'components'}
				<ComponentsTab />
			{:else if id === 'preview'}
				<PreviewTab />
			{:else}
				<ResultTab />
			{/if}
		{/if}
	</div>
{/each}

<style>
	.tab-bar {
		border-bottom: 1px solid var(--line);
		background: var(--panel);
	}

	.tab-strip {
		display: flex;
		gap: 0.25rem;
	}

	.tab-strip button {
		display: flex;
		min-height: 3.25rem;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding-inline: 1rem;
		border-bottom: 3px solid transparent;
		color: var(--muted);
		font-size: 0.875rem;
		font-weight: 600;
	}

	.tab-strip button:hover,
	.tab-strip button[aria-selected='true'] {
		background: var(--accent-soft);
		color: var(--accent-ink);
	}

	.tab-strip button[aria-selected='true'] {
		border-bottom-color: var(--accent-ink);
	}

	.tab-strip button:focus-visible {
		outline-offset: -3px;
	}

	.tab-caption {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.25rem;
	}

	.field-count {
		min-width: 1.125rem;
		padding-inline: 0.25rem;
		background: var(--accent-soft);
		color: var(--accent-ink);
		font-size: 0.6875rem;
		font-variant-numeric: tabular-nums;
		line-height: 1.125rem;
		text-align: center;
	}

	[aria-selected='true'] .field-count {
		background: var(--tile-blue);
		color: #fff;
	}

	@media (max-width: 36rem) {
		.tab-strip {
			display: grid;
			grid-template-columns: repeat(4, minmax(0, 1fr));
			gap: 0;
		}

		.tab-strip button {
			flex-direction: column;
			gap: 0.25rem;
			padding: 0.45rem 0;
			font-size: 0.75rem;
		}
	}
</style>
