<script lang="ts">
	import { IconArrowRight, IconInfoCircle, IconSquarePlus } from '@tabler/icons-svelte';
	import FileUpload from '../FileUpload/FileUpload.svelte';
	import SearchForm from '../SearchForm/SearchForm.svelte';
	import TabTitle from '../TabTilte/TabTitle.svelte';
	import Templates from '../Templates/Templates.svelte';

	let { onAddFields }: { onAddFields: () => void } = $props();
</script>

<div class="shell workspace">
	<div class="home-grid intro">
		<TabTitle
			title="Start a form"
			description="Build from scratch, pick a template, or open a form you’ve already saved."
		/>

		<button type="button" class="start-tile" onclick={onAddFields}>
			<IconSquarePlus size={34} stroke={1.5} aria-hidden="true" />
			<span>Add fields</span>
			<IconArrowRight size={20} stroke={1.75} aria-hidden="true" />
		</button>
	</div>

	<div class="home-grid">
		<Templates />

		<section aria-labelledby="existing-heading">
			<h2 id="existing-heading" class="section-heading">Existing forms</h2>
			<div class="panel tools">
				<SearchForm />
				<FileUpload />
			</div>
		</section>
	</div>

	<div class="notice">
		<IconInfoCircle size={18} stroke={1.75} aria-hidden="true" />
		<p>
			You’re responsible for the data you collect and share and for following applicable privacy
			laws.
		</p>
	</div>
</div>

<style>
	.home-grid {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(17rem, 1fr);
		gap: clamp(1rem, 2.4vw, 2rem);
	}

	.intro {
		align-items: stretch;
	}

	.start-tile {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 1.5rem 1rem;
		min-height: 9.5rem;
		align-content: space-between;
		align-items: center;
		padding: 1.25rem;
		background: var(--tile-blue);
		color: #fff;
		text-align: left;
		font-size: 1.25rem;
		font-weight: 650;
	}

	.start-tile :global(svg:first-child) {
		grid-column: 1 / -1;
	}

	.start-tile:hover {
		background: var(--tile-blue-hover);
	}

	.tools {
		display: grid;
		gap: 1rem;
		padding: 1rem;
	}

	@media (max-width: 46rem) {
		.home-grid {
			grid-template-columns: minmax(0, 1fr);
		}

		.start-tile {
			grid-template-columns: auto 1fr auto;
			min-height: 0;
			gap: 0.75rem;
			padding: 0.85rem 1rem;
		}

		.start-tile :global(svg:first-child) {
			grid-column: auto;
			width: 1.5rem;
		}
	}
</style>
