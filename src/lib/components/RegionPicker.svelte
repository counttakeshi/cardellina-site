<script lang="ts">
	/**
	 * "Anywhere you'd like to go?" as a colour-coded map. Tapping a region on
	 * the map, or its name, adds it to the trip and shows what it's like: how
	 * high, one line, three birds people come for. Names alone ("Pacific
	 * slope") asked newcomers to choose between places they couldn't picture.
	 */
	import { CHIAPAS_OUTLINE } from '$lib/data/chiapas-outline';
	import { REGIONS, regionShapes, type Region } from '$lib/data/regions';
	import { getSite } from '$lib/data/sites';

	interface Props {
		/** Region names on the trip. Bindable. */
		picked?: string[];
	}
	let { picked = $bindable([]) }: Props = $props();

	let focus = $state<Region | null>(null);

	function toggle(r: Region) {
		focus = r;
		picked = picked.includes(r.name) ? picked.filter((n) => n !== r.name) : [...picked, r.name];
	}

	const dots = REGIONS.flatMap((r) =>
		r.sites.map((id) => ({ region: r, site: getSite(id)! })).filter((d) => !!d.site)
	);
	const shapes = regionShapes(dots.map((d) => d.site));
</script>

<div class="rp">
	<svg class="rp-map" viewBox="55 35 670 535" role="group" aria-label="Regions of Chiapas">
		<path class="land" d={CHIAPAS_OUTLINE} />
		{#each shapes as sh (sh.region.id)}
			{@const on = picked.includes(sh.region.name)}
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -- the buttons beside the map do the same job for keyboards -->
			<path
				class="cell"
				d={sh.d}
				fill={sh.region.color}
				fill-opacity={on ? 0.62 : focus?.id === sh.region.id ? 0.45 : 0.28}
				onclick={() => toggle(sh.region)}
				onmouseenter={() => (focus = sh.region)}
			/>
		{/each}
		<!-- Everything outside the state painted over in the page colour, which
		     trims the colour to Chiapas. A clip-path did the same but stopped
		     some browsers from taking screenshots of the page. -->
		<path class="outside" d="M0,0 H760 V660 H0 Z {CHIAPAS_OUTLINE}" fill-rule="evenodd" />
		<path class="edge" d={CHIAPAS_OUTLINE} />
		{#each dots as d (d.site.id)}
			<circle class="dot" cx={d.site.x} cy={d.site.y} r="10" fill={d.region.color} pointer-events="none" />
		{/each}
	</svg>

	<div class="rp-side">
		<p class="rp-lbl">Explore the main birding regions</p>
		<div class="rp-chips">
			{#each REGIONS as r (r.id)}
				<button
					class="rp-chip"
					class:on={picked.includes(r.name)}
					style="--rc:{r.color}"
					aria-pressed={picked.includes(r.name)}
					onclick={() => toggle(r)}
					onmouseenter={() => (focus = r)}
					onfocus={() => (focus = r)}
				>
					<span class="sw"></span>
					<span class="nm">{r.name}</span>
					<span class="el">{r.elevation}</span>
				</button>
			{/each}
		</div>

		<div class="rp-card" aria-live="polite">
			{#if focus}
				<img src={focus.photo} alt={focus.name} width="72" height="72" loading="lazy" />
				<div>
					<p class="rc-name" style="color:{focus.color}">{focus.name} · {focus.elevation}</p>
					<p class="rc-line">{focus.line}</p>
					<p class="rc-birds">{focus.birds.join(' · ')}</p>
				</div>
			{:else}
				<p class="rc-hint">Point at a region to see what it's like. Tap to add it to your trip.</p>
			{/if}
		</div>
	</div>
</div>

<style>
	.rp {
		display: grid;
		grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
		gap: 1.2rem 1.6rem;
		align-items: start;
	}
	.rp-map {
		width: 100%;
		height: auto;
		display: block;
	}
	.land {
		fill: var(--white);
	}
	.outside {
		fill: var(--paper);
	}
	.edge {
		fill: none;
		stroke: #cfc6ca;
		stroke-width: 3;
	}
	.cell {
		cursor: pointer;
		transition: fill-opacity 0.15s;
	}
	.outside,
	.edge,
	.dot {
		pointer-events: none;
	}
	.dot {
		stroke: #fff;
		stroke-width: 3;
	}
	.rp-side {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		min-width: 0;
	}
	.rp-lbl {
		font-size: 15px;
		color: var(--stone);
		margin: 0 0 -0.3rem;
	}
	.rp-chips {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 0.4rem;
	}
	.rp-chip {
		display: grid;
		grid-template-columns: 14px minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.55rem;
		text-align: left;
		font: inherit;
		font-size: 15px;
		color: var(--ink);
		background: var(--white);
		border: 1px solid var(--rule);
		border-radius: 6px;
		padding: 0.55rem 0.75rem;
		cursor: pointer;
	}
	.rp-chip:hover,
	.rp-chip:focus-visible {
		border-color: var(--rc);
	}
	.rp-chip.on {
		border-color: var(--rc);
		background: color-mix(in srgb, var(--rc) 10%, white);
	}
	.sw {
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: var(--rc);
	}
	.rp-chip.on .sw {
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--rc) 30%, white);
	}
	.el {
		font-size: 13px;
		color: var(--stone);
		white-space: nowrap;
	}
	.rp-card {
		display: flex;
		gap: 0.9rem;
		align-items: flex-start;
		min-height: 88px;
		padding: 0.8rem 0.9rem;
		border-radius: 8px;
		background: var(--mist);
	}
	.rp-card img {
		width: 72px;
		height: 72px;
		object-fit: cover;
		border-radius: 6px;
		flex-shrink: 0;
	}
	.rc-name {
		font-weight: 700;
		font-size: 15px;
		margin: 0 0 0.15rem;
	}
	.rc-line,
	.rc-hint {
		font-size: 15px;
		line-height: 1.45;
		margin: 0;
	}
	.rc-hint {
		color: var(--stone);
		align-self: center;
	}
	.rc-birds {
		font-size: 13px;
		color: var(--canopy);
		margin: 0.3rem 0 0;
	}
	@media (max-width: 760px) {
		.rp {
			grid-template-columns: minmax(0, 1fr);
		}
		.rp-map {
			max-width: 340px;
			margin: 0 auto;
		}
	}
</style>
