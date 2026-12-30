<script>
	import { arrow, autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/dom';
	import { initializeStores, LightSwitch, Modal, storePopup, Toast } from '@skeletonlabs/skeleton';
	import { IconForms } from '@tabler/icons-svelte';

	import '../app.css';

	/** @type {{children?: import('svelte').Snippet}} */
	let { children } = $props();
	storePopup.set({ computePosition, autoUpdate, offset, shift, flip, arrow });
	initializeStores();
</script>

<svelte:head>
	<title>FormMe</title>
</svelte:head>

<Modal background="panel" shadow="shadow-none" buttonPositive="variant-filled-primary" />
<Toast position="br" background="panel" shadow="shadow-none" buttonDismiss="btn-icon btn-icon-sm" />

<header class="title-bar">
	<div class="shell title-bar-inner">
		<a href="/" class="wordmark">
			<span class="app-icon"><IconForms size={22} stroke={1.75} aria-hidden="true" /></span>
			FormMe
		</a>
		<div class="appearance">
			<span>Theme</span>
			<LightSwitch rounded="rounded-none" />
		</div>
	</div>
</header>

<main>
	{@render children?.()}
</main>

<style>
	.title-bar {
		background: #111e36;
		color: #fff;
	}

	.title-bar-inner {
		display: flex;
		min-height: 4rem;
		align-items: center;
		justify-content: space-between;
	}

	.wordmark,
	.appearance {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.wordmark {
		font-size: 1.2rem;
		font-weight: 650;
	}

	.app-icon {
		display: grid;
		width: 2.25rem;
		height: 2.25rem;
		place-items: center;
		background: var(--tile-blue);
	}

	.appearance {
		font-size: 0.8125rem;
		color: #d7e2f5;
	}
</style>
