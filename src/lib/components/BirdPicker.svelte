<script lang="ts">
	/**
	 * "Which birds are you after?" without leaving the planner. Tap the birds
	 * people ask us about most, or type any name: the box suggests from the
	 * bird library as you go, and anything it doesn't know is kept as typed.
	 *
	 * The list is shared with the bird library (targets.ts), so birds ticked
	 * there turn up here and the other way round.
	 */
	import { species } from '$lib/data/species';
	import { imageFor } from '$lib/ledger';
	import { saveTargets } from '$lib/targets';

	interface Props {
		/** Birds on the list. Bindable. */
		picked?: string[];
		/** Text typed but not yet added, so it still reaches us if the visitor stops there. */
		pending?: string;
	}
	let { picked = $bindable([]), pending = $bindable('') }: Props = $props();

	/** The birds most people write to us about. All have photos in the ledger. */
	const POPULAR = [
		'Horned Guan',
		'Pink-headed Warbler',
		'Resplendent Quetzal',
		'Rose-bellied Bunting',
		'Slender Sheartail',
		'Belted Flycatcher',
		'Lovely Cotinga',
		'Keel-billed Toucan',
		'Orange-breasted Bunting',
		'Cinnamon-tailed Sparrow',
		'Agami Heron',
		'Garnet-throated Hummingbird'
	].map((name) => ({ name, img: imageFor(name, 'thumb') }));

	const NAMES = species.map((s) => s.commonName);
	const fold = (s: string) =>
		s
			.normalize('NFD')
			.replace(/[̀-ͯ]/g, '')
			.toLowerCase();

	let active = $state(0);
	let open = $state(false);

	const suggestions = $derived.by(() => {
		const q = fold(pending.trim());
		if (q.length < 2) return [];
		const starts = NAMES.filter((n) => fold(n).split(/[\s-]/).some((w) => w.startsWith(q)) || fold(n).startsWith(q));
		const contains = NAMES.filter((n) => !starts.includes(n) && fold(n).includes(q));
		return [...starts, ...contains].filter((n) => !picked.includes(n)).slice(0, 6);
	});

	function set(next: string[]) {
		picked = next;
		saveTargets(next);
	}

	function toggle(name: string) {
		set(picked.includes(name) ? picked.filter((n) => n !== name) : [...picked, name]);
	}

	function add(name: string) {
		const clean = name.trim();
		if (clean && !picked.some((p) => fold(p) === fold(clean))) set([...picked, clean]);
	}

	function commit() {
		if (open && suggestions[active]) {
			add(suggestions[active]);
		} else {
			// Typed freely, perhaps several at once: "Horned Guan, any owls".
			pending.split(/[,;\n]/).forEach(add);
		}
		pending = '';
		active = 0;
	}

	function onKey(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			e.preventDefault();
			commit();
		} else if (e.key === 'ArrowDown' && suggestions.length) {
			e.preventDefault();
			open = true;
			active = (active + 1) % suggestions.length;
		} else if (e.key === 'ArrowUp' && suggestions.length) {
			e.preventDefault();
			active = (active - 1 + suggestions.length) % suggestions.length;
		} else if (e.key === 'Escape') {
			open = false;
		}
	}
</script>

<div class="bp">
	<p class="bp-lbl">Some of Chiapas's most sought-after birds</p>
	<div class="pop">
		{#each POPULAR as b (b.name)}
			{@const on = picked.includes(b.name)}
			<button class="tile" class:on aria-pressed={on} onclick={() => toggle(b.name)}>
				<span class="ph">
					<img src={b.img} alt="" width="96" height="96" loading="lazy" />
					{#if on}<span class="tick" aria-hidden="true">✓</span>{/if}
				</span>
				<span class="nm">{b.name}</span>
			</button>
		{/each}
	</div>

	<div class="search">
		<label class="bp-lbl" for="bp-input">You can also enter the name of any species.</label>
		<div class="box">
			<input
				id="bp-input"
				type="text"
				autocomplete="off"
				role="combobox"
				aria-expanded={open && suggestions.length > 0}
				aria-controls="bp-list"
				aria-autocomplete="list"
				placeholder="Start typing a name, then press Enter"
				bind:value={pending}
				oninput={() => {
					open = true;
					active = 0;
				}}
				onkeydown={onKey}
				onblur={() => setTimeout(() => (open = false), 150)}
			/>
			{#if open && suggestions.length}
				<ul id="bp-list" class="sugg" role="listbox">
					{#each suggestions as s, i (s)}
						{@const img = imageFor(s, 'thumb')}
						<li role="option" aria-selected={i === active}>
							<button
								class:act={i === active}
								onmousedown={(e) => e.preventDefault()}
								onclick={() => {
									add(s);
									pending = '';
								}}
							>
								{#if img}<img src={img} alt="" width="32" height="32" />{:else}<span class="noimg"></span>{/if}
								{s}
							</button>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</div>

	{#if picked.length}
		<div class="list" aria-live="polite">
			<span class="bp-lbl">Your list · {picked.length}</span>
			<div class="chips">
				{#each picked as bird (bird)}
					<button class="pk" onclick={() => toggle(bird)} aria-label="Remove {bird}">
						{bird}<span class="x" aria-hidden="true">×</span>
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.bp {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}
	/* Sentence case: these are full sentences now, and a sentence in
	   uppercase mono reads as shouting. */
	.bp-lbl {
		display: block;
		font-size: 15px;
		color: var(--stone);
		margin: 0 0 0.6rem;
	}
	.pop {
		display: grid;
		/* Two even rows of six; a row of seven and a row of five looked unfinished. */
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 0.9rem 0.7rem;
	}
	.tile {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.35rem;
		background: none;
		border: 0;
		padding: 0;
		font: inherit;
		cursor: pointer;
		color: var(--ink);
	}
	.ph {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 1;
		border-radius: 6px;
		overflow: hidden;
		outline: 2px solid transparent;
		outline-offset: 2px;
		transition: outline-color 0.14s;
	}
	.ph img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.tile:hover .ph,
	.tile:focus-visible .ph {
		outline-color: var(--rule);
	}
	.tile.on .ph {
		outline-color: var(--phwa);
	}
	.tick {
		position: absolute;
		top: 6px;
		right: 6px;
		width: 24px;
		height: 24px;
		border-radius: 50%;
		background: var(--phwa);
		color: #fff;
		font-size: 14px;
		display: grid;
		place-items: center;
	}
	.nm {
		font-size: 13px;
		line-height: 1.25;
		text-align: center;
	}
	.tile.on .nm {
		color: var(--phwa);
		font-weight: 700;
	}
	.box {
		position: relative;
		max-width: 620px;
	}
	input {
		display: block;
		width: 100%;
		font-family: var(--body);
		font-size: 16px;
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--rule);
		border-radius: 4px;
		background: var(--white);
		color: var(--ink);
	}
	input:focus {
		outline: 2px solid var(--phwa);
		outline-offset: 1px;
		border-color: transparent;
	}
	.sugg {
		position: absolute;
		z-index: 5;
		top: calc(100% + 4px);
		left: 0;
		right: 0;
		list-style: none;
		margin: 0;
		padding: 0.3rem;
		background: var(--white);
		border: 1px solid var(--rule);
		border-radius: 6px;
		box-shadow: 0 8px 24px rgba(38, 48, 58, 0.12);
	}
	.sugg button {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		width: 100%;
		text-align: left;
		font: inherit;
		font-size: 15px;
		color: var(--ink);
		background: none;
		border: 0;
		border-radius: 4px;
		padding: 0.35rem 0.5rem;
		cursor: pointer;
	}
	.sugg button.act,
	.sugg button:hover {
		background: var(--mist);
	}
	.sugg img,
	.noimg {
		width: 32px;
		height: 32px;
		border-radius: 4px;
		object-fit: cover;
		flex-shrink: 0;
	}
	.noimg {
		background: var(--mist);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.pk {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		font: inherit;
		font-size: 14px;
		background: var(--mist);
		border: 1px solid var(--rule);
		border-radius: 3px;
		padding: 5px 10px;
		color: var(--ink);
		cursor: pointer;
	}
	.pk:hover {
		border-color: var(--phwa);
		color: var(--phwa);
	}
	.x {
		color: var(--stone);
		font-size: 15px;
		line-height: 1;
	}
	@media (max-width: 760px) {
		.pop {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
	@media (max-width: 480px) {
		.pop {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
