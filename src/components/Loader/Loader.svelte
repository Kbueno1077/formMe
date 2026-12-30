<span class="loading-blocks" aria-hidden="true">
	<span></span><span></span><span></span>
</span>

<style>
	.loading-blocks {
		display: inline-flex;
		gap: 0.25rem;
	}

	.loading-blocks > span {
		width: 0.45rem;
		height: 0.45rem;
		background: var(--accent-ink);
		animation: pulse 1s ease-in-out infinite alternate;
	}

	.loading-blocks > span:nth-child(2) {
		animation-delay: 150ms;
	}

	.loading-blocks > span:nth-child(3) {
		animation-delay: 300ms;
	}

	@keyframes pulse {
		from {
			opacity: 0.3;
		}
		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.loading-blocks > span {
			animation: none;
		}
	}
</style>
