<script lang="ts">
	import { asset } from '$lib/ledger';
	import { base } from '$app/paths';
	import { dayTours, multiDayTrips } from '$lib/data/trips';
	import RouteMap from '$lib/components/RouteMap.svelte';
	import { BEGINNER_WALK_URL } from '$lib/config';
	import Seo from '$lib/components/Seo.svelte';
	import { pageTitle, pageDescription, fixedSeo } from '$lib/seo';
	import { crumbsFor } from '$lib/breadcrumbs';
	import { breadcrumbJsonLd } from '$lib/jsonld';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import { imageAttrs } from '$lib/imageSize';
	import { altFor } from '$lib/ledger';
	import { approxUsd, fmtMxn, PRICE_NOTE } from '$lib/pricing';

	/** Title and description overrides for this page; empty until Ben fills them. */
	const seo = fixedSeo('/trips');

	const HERO = asset('images/dscn5960-AGB2B6qXevFLZNPP-full.webp');

	type Panel = 'day' | 'multi-day';

	const PANELS: { id: Panel; label: string; blurb: string }[] = [
		{ id: 'day', label: 'Day trips', blurb: 'One morning out, from the highlands to the coast' },
		{
			id: 'multi-day',
			label: 'Multi-day trips',
			blurb: 'Routes we know well, three days to a full expedition'
		}
	];

	let panel = $state<Panel>('day');

	// The page is prerendered, so the open panel cannot come from a query string:
	// SvelteKit rejects searchParams during prerendering, because one HTML file
	// has to serve every URL. A hash never reaches the server, so it is safe.
	function panelFromHash(hash: string): Panel | null {
		const id = hash.replace(/^#/, '');
		if (id === 'beginners') return 'day';
		return PANELS.some((p) => p.id === id) ? (id as Panel) : null;
	}

	$effect(() => {
		// The planner used to be a third panel here; old links still point at it.
		if (window.location.hash === '#personalised') {
			window.location.replace(`${base}/plan`);
			return;
		}
		const sync = () => {
			const found = panelFromHash(window.location.hash);
			if (found) panel = found;
		};
		sync();
		window.addEventListener('hashchange', sync);
		return () => window.removeEventListener('hashchange', sync);
	});

	function show(id: Panel) {
		panel = id;
		// replaceState rather than assigning location.hash, which would also jump.
		history.replaceState(null, '', `#${id}`);
	}

</script>

<Seo
	jsonLd={[breadcrumbJsonLd(crumbsFor('/trips'))]}
	title={pageTitle(seo.seoTitle, 'Birding Tours in Chiapas | Cardellina - Chiapas Birding Tours')}
	description={pageDescription(seo.metaDescription, 'Day tours, multi-day routes, and trips built from scratch around your target birds, across the whole of Chiapas.')}
/>

<header class="hero" style="--hero-img:url('{HERO}')">
	<div class="wrap hero-inner">
		<h1>Trips</h1>
		<p>A morning out, a fortnight across the state, or something built around your list.</p>
	</div>
</header>

<Breadcrumbs crumbs={crumbsFor('/trips')} />

<div class="wrap">
	<nav class="tabs" aria-label="Kinds of trip">
		{#each PANELS as p (p.id)}
			<!-- The id makes #day a real anchor, so the link scrolls to the tab strip
			     as well as opening the panel — and the prerenderer can verify it. -->
			<button id={p.id} class="tab" class:on={panel === p.id} onclick={() => show(p.id)}>
				<span class="t-label">{p.label}</span>
				<span class="t-blurb">{p.blurb}</span>
			</button>
		{/each}
		<a class="tab tab-link" href="{base}/plan">
			<span class="t-label">Personalised trip →</span>
			<span class="t-blurb">Tell us your birds and we plan the route</span>
		</a>
	</nav>
</div>

<!--
	All three panels are in the HTML, with the inactive ones hidden, rather than
	only the open one being rendered.

	This is why the four multi-day routes were invisible to search engines. The
	page prerenders with the day panel open, so /trips shipped the six day tours
	and nothing else: the only links to the routes lived inside a branch that
	never ran at build time, and a crawler reading the static file could not
	reach /trips/full-endemics at all.

	The hash behaviour is untouched. `hidden` costs the weight of the markup and
	buys four pages that can be found.
-->
<section class="panel" hidden={panel !== 'day'}>
		<div class="wrap">
			<div class="grid">
				{#each dayTours as tour (tour.slug)}
					<article class="card">
						<div class="c-img"><img src={tour.image} {...imageAttrs(tour.image)} alt={altFor(tour.image, tour.name)} loading="lazy" /></div>
						<div class="c-body">
							<p class="c-kicker">{tour.habitat}</p>
							<h3 class="c-name">
								<a class="stretch" href="{base}/trips/{tour.slug}">{tour.name}</a>
							</h3>
							<p class="c-tag">{tour.tagline}</p>
							<p class="c-blurb">{tour.blurb}</p>
							<p class="c-birds">{tour.birds.join(' · ')}</p>
							<div class="c-foot">
								<div class="c-meta">
									<span class="c-price">{approxUsd(tour.priceMxn)}</span>
									<span class="c-mxn">{fmtMxn(tour.priceMxn)}</span>
									<span class="c-party">{tour.party}</span>
								</div>
								<span class="c-link">See the tour →</span>
							</div>
							{#if tour.note}<span class="c-note">{tour.note}</span>{/if}
						</div>
					</article>
				{/each}
				<!-- Not one of ours to sell: Andrea runs these, booked through Airbnb. -->
				<article class="card beginners" id="beginners">
					<div class="c-body">
						<p class="c-kicker">Small group · binoculars provided</p>
						<h3 class="c-name">
							<a class="stretch" href={BEGINNER_WALK_URL} target="_blank" rel="noopener">A morning walk for beginners</a>
						</h3>
						<p class="c-blurb">New to birding? Join a small group near San Cristóbal and learn to find and name the common birds, with an eye on the plants and other wildlife too.</p>
						<div class="c-foot">
							<span class="c-link">Book on Airbnb →</span>
						</div>
					</div>
				</article>
			</div>

			<p class="panel-foot">{PRICE_NOTE}</p>
		</div>
	</section>

<section class="panel" hidden={panel !== 'multi-day'}>
		<div class="wrap">
			<div class="grid">
				{#each multiDayTrips as trip (trip.slug)}
					<article class="card">
						<div class="c-img">
							<img src={trip.image} {...imageAttrs(trip.image)} alt={altFor(trip.image, trip.name)} loading="lazy" />
							<span class="c-days">{trip.days}</span>
							<div class="c-route"><RouteMap stops={trip.stops} compact label="{trip.name} route" /></div>
						</div>
						<div class="c-body">
							<p class="c-kicker">{trip.theme}</p>
							<h3 class="c-name">
								<a class="stretch" href="{base}/trips/{trip.slug}">{trip.name}</a>
							</h3>
							<p class="c-blurb"><span class="c-beyond">Beyond the birds</span>{trip.beyond}</p>
							<p class="c-birds">{trip.birds.join(' · ')}</p>
							<div class="c-foot">
								{#if trip.priceMxn}
									<div class="c-meta">
										<span class="c-price">{approxUsd(trip.priceMxn)}</span>
										<span class="c-mxn">{fmtMxn(trip.priceMxn)}</span>
										<span class="c-party">1–2 people</span>
									</div>
								{/if}
								<span class="c-link">See the itinerary →</span>
							</div>
						</div>
					</article>
				{/each}
			</div>

			<p class="panel-foot">
				None of these quite right?
				<a class="inline-link" href="{base}/plan">Plan a trip around your birds →</a>
			</p>
		</div>
	</section>


<style>
	.hero {
		position: relative;
		min-height: clamp(200px, 26vw, 300px);
		display: flex;
		align-items: flex-end;
		background:
			linear-gradient(
				180deg,
				rgba(38, 48, 58, 0.35) 0%,
				rgba(38, 48, 58, 0.3) 40%,
				rgba(38, 48, 58, 0.9) 100%
			),
			/* Original crop used gravity 0.8x0.2; centring cut the trogon's head off. */
			var(--hero-img) 80% 20%/cover no-repeat;
		background-color: var(--ink);
	}
	.hero-inner {
		padding: 1.6rem 0 1.8rem;
		width: 100%;
	}
	.hero h1 {
		font-family: var(--display);
		font-weight: 400;
		font-size: clamp(30px, 4.5vw, 44px);
		line-height: 1.05;
		letter-spacing: -0.015em;
		color: #fff;
		margin-bottom: 0.35rem;
	}
	.hero p {
		font-size: 15px;
		color: rgba(255, 255, 255, 0.82);
		max-width: 62ch;
	}

	/* Three real choices rather than a row of words: each tab carries the line
	   that tells you whether it is the one you want. */
	.tabs {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.8rem;
		margin-top: 2.2rem;
	}
	.tab {
		display: flex;
		flex-direction: column;
		gap: 4px;
		text-align: left;
		background: var(--white);
		border: 1px solid var(--rule);
		border-radius: 5px;
		padding: 0.9rem 1.1rem;
		cursor: pointer;
		transition:
			border-color 0.16s,
			background 0.16s;
	}
	.tab:hover {
		border-color: var(--canopy);
	}
	.tab.on {
		background: var(--ink);
		border-color: var(--ink);
	}
	.t-label {
		font-family: var(--display);
		font-size: 19px;
		color: var(--ink);
		line-height: 1.15;
	}
	.tab.on .t-label {
		color: #fff;
	}
	.t-blurb {
		font-size: 13px;
		line-height: 1.45;
		color: var(--stone);
	}
	.tab.on .t-blurb {
		color: rgba(255, 255, 255, 0.66);
	}

	.panel {
		padding: 2.8rem 0 4rem;
	}

	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.6rem;
	}
	.card {
		position: relative;
		display: flex;
		flex-direction: column;
		background: var(--white);
		border: 1px solid var(--rule);
		border-radius: 5px;
		overflow: hidden;
		transition:
			border-color 0.2s ease,
			transform 0.2s ease,
			box-shadow 0.2s ease;
	}
	/* One anchor stretched over the card: whole-card click, single tab stop. */
	.stretch {
		text-decoration: none;
		color: inherit;
	}
	.stretch::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
	}
	.card:focus-within {
		border-color: var(--canopy);
		box-shadow: 0 0 0 3px rgba(214, 68, 111, 0.25);
	}
	.card:hover {
		border-color: var(--canopy);
		transform: translateY(-3px);
		box-shadow: 0 12px 30px rgba(38, 48, 58, 0.08);
	}
	.c-img {
		position: relative;
		aspect-ratio: 16/10;
		overflow: hidden;
		background: var(--ink);
	}
	.c-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.5s ease;
	}
	.card:hover .c-img img {
		transform: scale(1.05);
	}
	/* Where in Chiapas the route goes, in the corner of the photo. */
	.c-route {
		position: absolute;
		left: 12px;
		bottom: 12px;
		width: 136px;
		padding: 6px;
		background: rgba(255, 255, 255, 0.9);
		border-radius: 6px;
		box-shadow: 0 2px 10px rgba(38, 48, 58, 0.18);
		pointer-events: none;
	}
	@media (max-width: 560px) {
		.c-route {
			width: 104px;
			left: 10px;
			bottom: 10px;
		}
	}
	.c-days {
		position: absolute;
		top: 0.8rem;
		right: 0.8rem;
		background: rgba(38, 48, 58, 0.88);
		color: #fff;
		font-family: var(--mono);
		font-size: 13px;
		letter-spacing: 0.04em;
		padding: 4px 9px;
		border-radius: 3px;
	}
	.c-body {
		padding: 1.5rem 1.6rem 1.6rem;
		display: flex;
		flex-direction: column;
		flex: 1;
	}
	.c-kicker {
		font-family: var(--mono);
		font-size: 13px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--stone);
		margin-bottom: 0.6rem;
	}
	.c-name {
		font-family: var(--display);
		font-weight: 500;
		font-size: 26px;
		line-height: 1.1;
		color: var(--ink);
	}
	.c-tag {
		font-family: var(--display);
		font-style: italic;
		font-size: 17px;
		color: var(--phwa);
		margin-bottom: 0.9rem;
	}
	.c-blurb {
		font-size: 15px;
		color: var(--stone);
		line-height: 1.6;
		margin: 0.7rem 0 1rem;
	}
	.c-birds {
		font-size: 13px;
		color: var(--canopy);
		line-height: 1.55;
		padding: 0.8rem 0;
		border-top: 1px solid var(--rule);
		border-bottom: 1px solid var(--rule);
		margin-bottom: 1.1rem;
	}
	.c-foot {
		margin-top: auto;
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		flex-wrap: wrap;
	}
	.c-meta {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.c-price {
		font-family: var(--display);
		font-size: 22px;
		color: var(--ink);
		line-height: 1;
	}
	.c-mxn {
		font-family: var(--mono);
		font-size: 13px;
		color: var(--ink);
		margin-top: 2px;
	}
	.c-party {
		font-family: var(--mono);
		font-size: 13px;
		color: var(--stone);
	}
	.c-link {
		font-weight: 700;
		font-size: 14px;
		color: var(--canopy);
		white-space: nowrap;
		border-bottom: 1.5px solid var(--canopy);
		padding-bottom: 2px;
		transition:
			color 0.18s,
			border-color 0.18s;
	}
	.card:hover .c-link {
		color: var(--phwa);
		border-color: var(--phwa);
	}
	.c-note {
		font-family: var(--mono);
		font-size: 13px;
		color: var(--lichen);
		margin-top: 0.9rem;
	}

	/*
	 * Lines each card's rows up with its neighbour's, so the dividers, prices and
	 * links sit level however long the copy runs. Eight rows: the photo, then
	 * kicker, name, tagline, blurb, birds, foot and note. Multi-day cards leave the
	 * last two empty, which is why the gap moves to a margin: a grid gap would add
	 * space for every empty row.
	 */
	@supports (grid-template-rows: subgrid) {
		.grid {
			row-gap: 0;
			margin-bottom: -1.6rem;
		}
		.card {
			display: grid;
			grid-row: span 8;
			grid-template-rows: subgrid;
			margin-bottom: 1.6rem;
		}
		.c-body {
			display: grid;
			grid-row: 2 / -1;
			grid-template-rows: subgrid;
		}
		.c-foot {
			margin-top: 0;
		}
	}

	.panel-foot {
		margin-top: 2rem;
		font-size: 15.5px;
		color: var(--stone);
	}
	.inline-link {
		background: none;
		border: 0;
		padding: 0;
		font: inherit;
		font-weight: 700;
		color: var(--canopy);
		border-bottom: 1.5px solid var(--canopy);
		cursor: pointer;
	}
	.inline-link:hover {
		color: var(--phwa);
		border-color: var(--phwa);
	}

	.c-beyond {
		display: block;
		font-family: var(--mono);
		font-size: 13px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--canopy);
		margin-bottom: 0.25rem;
	}
	.tab-link {
		text-decoration: none;
		color: inherit;
	}
	.beginners {
		background: var(--mist);
		border-style: dashed;
	}
	.inline-link {
		text-decoration: none;
	}
	.panel[hidden] {
		display: none;
	}

	@media (max-width: 820px) {
		.tabs {
			grid-template-columns: 1fr;
			gap: 0.6rem;
		}
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
