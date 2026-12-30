<script lang="ts">
	interface Props {
		title: string;
		description?: string;
	}

	let { title, description }: Props = $props();
</script>

<header class="page-heading">
	<h1>{title}</h1>
	{#if description}<p>{description}</p>{/if}
</header>

<style>
	.page-heading {
		display: grid;
		gap: 0.65rem;
		align-content: center;
	}

	h1 {
		font-size: clamp(2.25rem, 5vw, 3.5rem);
		font-weight: 650;
		letter-spacing: -0.055em;
		line-height: 1.05;
		overflow-wrap: anywhere;
	}

	p {
		max-width: 42ch;
		color: var(--muted);
		font-size: 1rem;
		line-height: 1.6;
	}
</style>
