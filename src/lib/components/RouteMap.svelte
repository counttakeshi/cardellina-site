<script lang="ts">
	/**
	 * A small map of one multi-day route: the stops joined in order, each dot in
	 * its region's colour. It answers "where in Chiapas does this go?" at a
	 * glance, which a list of place names cannot for someone who has never been.
	 *
	 * `compact` is the card version, with no list. The full version lists the
	 * stops underneath, in order, because numbers inside dots this small would
	 * be unreadable.
	 */
	import { CHIAPAS_OUTLINE } from '$lib/data/chiapas-outline';
	import { getSite } from '$lib/data/sites';

	interface Props {
		stops: string[];
		compact?: boolean;
		label?: string;
	}
	let { stops, compact = false, label = 'Route map' }: Props = $props();

	const points = $derived(stops.map((id) => getSite(id)).filter((s) => !!s));
	const path = $derived(points.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' '));
</script>

<figure class="route" class:compact>
	<svg viewBox="55 35 670 535" role="img" aria-label="{label}: {points.map((p) => p.name).join(', ')}">
		<path class="land" d={CHIAPAS_OUTLINE} />
		<path class="line" d={path} />
		{#each points as p, i (p.id + i)}
			<circle cx={p.x} cy={p.y} r={compact ? 20 : 11} fill={p.zoneColor} class="stop" />
		{/each}
	</svg>
	{#if !compact}
		<figcaption>
			<ol>
				{#each points as p, i (p.id + i)}
					<li><span class="dot" style="background:{p.zoneColor}"></span>{p.name}</li>
				{/each}
			</ol>
		</figcaption>
	{/if}
</figure>

<style>
	.route {
		margin: 0;
	}
	svg {
		display: block;
		width: 100%;
		height: auto;
	}
	.land {
		fill: var(--mist);
		stroke: var(--rule);
		stroke-width: 3;
	}
	.line {
		fill: none;
		stroke: var(--ink);
		stroke-width: 4;
		stroke-dasharray: 10 8;
		stroke-linecap: round;
		stroke-linejoin: round;
		opacity: 0.55;
	}
	.stop {
		stroke: #fff;
		stroke-width: 4;
	}
	.compact .land {
		fill: rgba(255, 255, 255, 0.92);
		stroke: rgba(38, 48, 58, 0.25);
	}
	.compact .line {
		stroke-width: 9;
		stroke-dasharray: none;
		opacity: 0.7;
	}
	figcaption {
		margin-top: 0.6rem;
	}
	/* One stop per line, in the order the route visits them. Numbers would
	   suggest matching numbers on the map, which are too small to carry them. */
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
		/* One column in the narrow side card, two on a phone, where the list
		   would otherwise run to half a screen. Reads down each column. */
		columns: 150px 2;
		column-gap: 1rem;
		font-size: 14px;
		color: var(--ink);
	}
	li {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		break-inside: avoid;
		margin-bottom: 0.3rem;
	}
	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		flex-shrink: 0;
	}
</style>
