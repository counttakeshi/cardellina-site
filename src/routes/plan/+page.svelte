<script lang="ts">
	import { asset } from '$lib/ledger';
	import { base } from '$app/paths';
	import ContactForm from '$lib/components/ContactForm.svelte';
	import { whatsappLink, CONTACT_EMAIL, EBIRD_TARGETS } from '$lib/config';
	import Seo from '$lib/components/Seo.svelte';
	import { pageTitle, pageDescription, fixedSeo } from '$lib/seo';
	import { crumbsFor } from '$lib/breadcrumbs';
	import { breadcrumbJsonLd } from '$lib/jsonld';
	import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
	import { readTargets } from '$lib/targets';
	import BirdPicker from '$lib/components/BirdPicker.svelte';
	import RegionPicker from '$lib/components/RegionPicker.svelte';
	import { species } from '$lib/data/species';
	import { onMount } from 'svelte';

	/** Title and description overrides for this page; empty until Ben fills them. */
	const seo = fixedSeo('/plan');

	/**
	 * The trip planner. It used to sit behind the third tab on /trips, where
	 * Clarity showed almost nobody reaching it, while this URL, the one every
	 * "Plan a trip" button points at, held a page of three choices. Now the
	 * button opens the planner itself, and the other two choices are a line at
	 * the top for anyone who isn't ready.
	 */
	const HERO = asset(
		'images/feizal-and-valente-birdwatching-at-sumidero-canyon-AE0P0plDJlTR6J5M-full.webp'
	);

	const DURATIONS = [
		'One day',
		'2–3 days',
		'4–7 days',
		'8–14 days',
		'More than two weeks',
		'Not yet decided'
	];

	/**
	 * Rough timing first, exact dates only if they have them. The old prompt,
	 * "e.g. March 2027", read to one visitor as though we were booked up for a
	 * year.
	 */
	const SPECIFIC = 'Specific dates';
	const WHEN = ['In the next few weeks', 'In the next few months', 'Dates not yet decided', SPECIFIC];

	let duration = $state('');
	let when = $state('');
	let dateFrom = $state('');
	let dateTo = $state('');
	/** A bird name typed but not yet added to the list. */
	let typedBird = $state('');
	let regions = $state<string[]>([]);
	/** Birds on the list: picked here, or ticked in the bird library and carried over. */
	let pickedBirds = $state<string[]>([]);

	/**
	 * The answers above the form, kept in this tab. "Browse all species" leaves
	 * the page, and coming back used to start the planner from scratch. The
	 * birds have their own store (targets.ts), shared with the bird library.
	 */
	const DRAFT = 'cardellina:plan';
	let restored = $state(false);

	onMount(() => {
		pickedBirds = readTargets(window.location.search);
		try {
			const d = JSON.parse(sessionStorage.getItem(DRAFT) ?? 'null');
			if (d) {
				duration = d.duration ?? '';
				when = d.when ?? '';
				dateFrom = d.dateFrom ?? '';
				dateTo = d.dateTo ?? '';
				typedBird = d.typedBird ?? '';
				regions = Array.isArray(d.regions) ? d.regions : [];
			}
		} catch {
			// Storage blocked or unreadable: start empty.
		}
		restored = true;
	});

	$effect(() => {
		const draft = JSON.stringify({ duration, when, dateFrom, dateTo, typedBird, regions });
		if (!restored) return;
		try {
			sessionStorage.setItem(DRAFT, draft);
		} catch {
			// Storage blocked: the planner still works, it just won't remember.
		}
	});

	function forgetDraft() {
		try {
			sessionStorage.removeItem(DRAFT);
		} catch {
			// Nothing was stored.
		}
	}

	const day = (iso: string) =>
		new Date(`${iso}T12:00`).toLocaleDateString('en-GB', {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		});

	const dates = $derived(
		when === SPECIFIC
			? [dateFrom, dateTo].filter(Boolean).map(day).join(' to ') || SPECIFIC
			: when
	);
	const birdsText = $derived([...pickedBirds, typedBird.trim()].filter(Boolean).join(', '));
</script>

<Seo
	jsonLd={[breadcrumbJsonLd(crumbsFor('/plan'))]}
	title={pageTitle(seo.seoTitle, 'Plan a trip | Cardellina - Chiapas Birding Tours')}
	description={pageDescription(seo.metaDescription, "Tell us how long you have and which birds you're after, and we'll plan a birding trip in Chiapas around them.")}
/>

<header class="hero" style="--hero-img:url('{HERO}')">
	<div class="wrap hero-inner">
		<h1>Plan a trip</h1>
	</div>
</header>

<Breadcrumbs crumbs={crumbsFor('/plan')} />

<div class="wrap page">
	<div class="build">
		<p class="build-out">
			Not ready to plan? <a href="{base}/contact">Ask us a question</a> or
			<a href="{base}/trips">see the trips we run</a>.
		</p>

		<div class="q">
			<h3><span class="qn">1</span> How much time do you have?</h3>
			<div class="chips">
				{#each DURATIONS as d (d)}
					<button class="chip" class:on={duration === d} onclick={() => (duration = duration === d ? '' : d)}>
						{d}
					</button>
				{/each}
			</div>
		</div>

		<div class="q">
			<h3><span class="qn">2</span> When are you planning to visit?</h3>
			<div class="chips">
				{#each WHEN as w (w)}
					<button class="chip" class:on={when === w} onclick={() => (when = when === w ? '' : w)}>{w}</button>
				{/each}
			</div>
			{#if when === SPECIFIC}
				<div class="dates">
					<label>
						From
						<input class="txt" type="date" bind:value={dateFrom} />
					</label>
					<label>
						To
						<input class="txt" type="date" bind:value={dateTo} min={dateFrom || undefined} />
					</label>
				</div>
			{/if}
		</div>

		<div class="q">
			<h3><span class="qn">3</span> Which species would you particularly like to see?</h3>
			<BirdPicker bind:picked={pickedBirds} bind:pending={typedBird} />
			<p class="more">
				<a href="{base}/birds">Browse all {species.length} species in our bird list</a> or
				<a href={EBIRD_TARGETS} target="_blank" rel="noopener">create a target list on eBird</a>.
			</p>
		</div>

		<div class="q">
			<h3><span class="qn">4</span> Which parts of Chiapas interest you?</h3>
			<RegionPicker bind:picked={regions} />
		</div>
	</div>

	<div class="handoff">
		<div class="ho-head">
			<h2>Your trip enquiry</h2>
			<p class="ho-sum">
				Tell us a little more about your plans. We'll review your preferences and get back to you
				with suggestions.
			</p>
		</div>
		<ContactForm
			kind="personalised"
			draftKey="cardellina:plan-form"
			onsent={forgetDraft}
			prefill={{
				'Trip length': duration,
				'Possible dates': dates,
				'Target birds': birdsText,
				Regions: regions.join(', ')
			}}
		/>
	</div>

	<p class="direct">
		Alternatively, contact us directly via
		<a href={whatsappLink()} target="_blank" rel="noopener">WhatsApp</a> or
		<a href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a>.
	</p>
</div>

<style>
	.hero {
		position: relative;
		min-height: clamp(200px, 26vw, 320px);
		display: flex;
		align-items: flex-end;
		background:
			linear-gradient(
				180deg,
				rgba(38, 48, 58, 0.25) 0%,
				rgba(38, 48, 58, 0.3) 45%,
				rgba(38, 48, 58, 0.88) 100%
			),
			var(--hero-img) center 35% / cover no-repeat;
	}
	.hero-inner {
		/* .wrap centres itself with auto margins; as a flex child it would shrink
		   to the width of the heading and take the centring with it. */
		width: 100%;
		padding-block: 2.6rem 2rem;
	}
	.hero h1 {
		font-family: var(--display);
		font-weight: 300;
		font-size: clamp(34px, 5vw, 54px);
		line-height: 1.05;
		letter-spacing: -0.02em;
		color: #fff;
	}


	.page {
		padding-block: 2.4rem 4rem;
		display: flex;
		flex-direction: column;
		gap: 2.4rem;
		max-width: 880px;
	}

	/* ── builder ── */
	.build {
		display: flex;
		flex-direction: column;
		gap: 2.6rem;
	}
	/* Deliberately quiet: an exit, not a competing offer. The gap on .build is
	   2.8rem, which would leave this floating a long way from question 1, so it
	   pulls its own bottom margin back in. */
	.build-out {
		margin-bottom: -2rem;
		font-size: 15px;
		color: var(--stone);
	}
	.build-out a {
		color: var(--canopy);
		font-weight: 700;
		text-decoration: none;
		border-bottom: 1.5px solid var(--canopy);
		padding-bottom: 1px;
	}
	.build-out a:hover {
		color: var(--phwa);
		border-color: var(--phwa);
	}

	.q h3 {
		font-family: var(--display);
		font-weight: 500;
		font-size: 22px;
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin-bottom: 0.9rem;
	}
	.qn {
		font-family: var(--mono);
		font-size: 13px;
		color: var(--phwa);
		border: 1px solid rgba(200, 52, 79, 0.4);
		border-radius: 50%;
		width: 24px;
		height: 24px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.chip {
		font-size: 14px;
		background: var(--white);
		border: 1px solid var(--rule);
		border-radius: 3px;
		padding: 8px 14px;
		color: var(--canopy);
		cursor: pointer;
		transition:
			background 0.14s,
			border-color 0.14s,
			color 0.14s;
	}
	.chip:hover {
		border-color: var(--canopy);
	}
	.chip.on {
		background: var(--ink);
		border-color: var(--ink);
		color: #fff;
	}
	.txt {
		/* Inputs and textareas are inline-level by default, so the eBird link below
		   flowed up beside the box instead of under it. */
		display: block;
		width: 100%;
		max-width: 620px;
		font-family: var(--body);
		font-size: 15px;
		padding: 0.75rem 0.9rem;
		border: 1px solid var(--rule);
		border-radius: 4px;
		background: var(--white);
		color: var(--ink);
	}
	.txt:focus {
		outline: 2px solid var(--phwa);
		outline-offset: 1px;
		border-color: transparent;
	}
	/* Each link underlined on its own, close under the words. The old line
	   ran one border under the whole sentence, so it never matched the links. */
	.more {
		margin-top: 1rem;
		font-size: 15px;
		color: var(--stone);
	}
	.more a {
		color: var(--canopy);
		font-weight: 600;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.more a:hover {
		color: var(--phwa);
	}
	.dates {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem 1.2rem;
		margin-top: 0.9rem;
	}
	.dates label {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 14px;
		color: var(--stone);
	}
	.dates .txt {
		width: 200px;
		font-size: 16px;
	}

	.handoff {
		margin-top: 1rem;
		padding-top: 2.5rem;
		border-top: 1px solid var(--rule);
	}
	.ho-head h2 {
		font-family: var(--display);
		font-weight: 400;
		font-size: 30px;
		margin-bottom: 0.5rem;
	}
	.ho-sum {
		font-size: 15px;
		color: var(--stone);
		margin-bottom: 1.8rem;
	}

	.direct {
		border-top: 1px solid var(--rule);
		margin-top: 1rem;
		padding-top: 2rem;
		font-size: 15px;
		color: var(--stone);
	}
	.direct a {
		color: var(--canopy);
		font-weight: 600;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.direct a:hover {
		color: var(--phwa);
	}
</style>
