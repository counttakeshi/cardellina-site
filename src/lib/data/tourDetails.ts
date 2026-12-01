import { asset } from '$lib/ledger';
import { getDayTour } from '$lib/data/trips';
import { approxUsd, fmtMxn } from '$lib/pricing';
/**
 * Full detail pages for every day tour and multi-day trip. Keyed by the same slug
 * used in trips.ts, so the listing cards and these pages stay in step.
 *
 * Originally transcribed from the old site, but this file is now edited by hand —
 * it is the source of truth for tour copy, not a generated artefact. Do not
 * regenerate it from the old site or you will lose later rewrites.
 */

export interface TourFact {
	label: string;
	/** May contain light inline markup, e.g. a muted note beside the price. */
	value: string;
}

export interface TourPhoto {
	thumb: string;
	full: string;
	alt: string;
	/** The bird, or the place. Kept short: this is the thumbnail label. */
	caption: string;
	/** Photographer, shown only in the lightbox. Absent when none is required. */
	credit?: string;
	/** A place rather than a bird, so the gallery can say it shows both. */
	place?: boolean;
}

export interface ItineraryDay {
	label: string;
	title: string;
	body: string[];
	/** Overnight location, or how the trip ends. */
	stay: string;
	/** The day's highlight species, shown as chips above the prose. */
	birds?: string[];
}


export interface TourReview {
	/** The quote, exactly as written. */
	quote: string;
	name: string;
	country?: string;
	/** When they travelled, e.g. "March 2026". */
	month?: string;
	/** Where it was published, so a reader can check it. */
	sourceUrl?: string;
}

export interface GroupDeparture {
	/** ISO date. */
	start: string;
	/** ISO date. */
	end: string;
	priceMxn: number;
	seats: number;
	seatsLeft: number;
	status: 'open' | 'nearly full' | 'full' | 'cancelled';
}

interface TourBase {
	slug: string;
	title: string;
	/**
	 * COPY: a <title> written for search, roughly 50 characters before the brand
	 * tail. Empty keeps the title the page uses today, exactly as it is.
	 */
	seoTitle?: string;
	/**
	 * COPY: the description shown under the result, roughly 150 to 160
	 * characters. Empty keeps today's behaviour.
	 */
	metaDescription?: string;
	hero: string;
	/** object-position for the hero crop, from the original CDN gravity. */
	heroFocus?: string;

	/**
	 * D4. All optional, all empty, all rendering nothing until filled. A tour
	 * page shows a block only when it has something to put in it, so filling one
	 * field on one tour changes one page.
	 */

	/** COPY: e.g. "November to March". Feeds the table on /chiapas/when-to-go. */
	bestMonths?: string;
	/** COPY: e.g. "Moderate. Three to four hours walking, some of it uphill." */
	difficulty?: string;
	/** Metres. Shown as a fact; also the honest answer to an altitude question. */
	maxAltitudeM?: number;
	/** COPY: e.g. "05:30". Feeds the table on /chiapas/getting-there. */
	startTime?: string;
	/** COPY: the places you will collect from, most common first. */
	pickupPoints?: string[];
	/** COPY: one short line per item. Rendered as a list. */
	whatToBring?: string[];
	/**
	 * Verbatim quotes from people who went. Never paraphrased, never composed:
	 * a review the business wrote is not a review.
	 *
	 * NEEDS BEN: these are not marked up as structured data and should not be.
	 * Google's guidance is that a business is ineligible for review stars on
	 * pages where it controls the reviews about itself.
	 */
	reviews?: TourReview[];
	/** D7. "Seen on X of Y outings" when present. From hitRates.ts. */
	hitRates?: boolean;
	/** Routes only. Until this is filled the TouristTrip carries no Offer. */
	fromPriceMxn?: number;
	/** D8. Fixed departures. The page shows a table and the offers follow. */
	groupDepartures?: GroupDeparture[];
	/**
	 * True when the whole route stays outside every area named in the three
	 * government advisories. Feeds the table on /chiapas/safety.
	 *
	 * NEEDS BEN: only set this where you have checked it against the current
	 * advisories, and recheck when they change. It is a claim about safety.
	 */
	outsideAdvisoryAreas?: boolean;
	facts: TourFact[];
	gallery: TourPhoto[];
}

export interface DayTourDetail extends TourBase {
	kind: 'day';
	habitat: string;
	tagline: string;
	intro: string[];
	targets: string[];
}

export interface MultiDayDetail extends TourBase {
	kind: 'multi-day';
	length: string;
	summary: string;
	draftNote: string;
	headlineBirds: string[];
	days: ItineraryDay[];
}

export type TourDetail = DayTourDetail | MultiDayDetail;

/** The price row. Prices live in trips.ts, so each tour has one copy. */
function priceFact(slug: string): string {
	const mxn = getDayTour(slug)?.priceMxn;
	if (!mxn) throw new Error(`No price for ${slug}`);
	return `${approxUsd(mxn)}<br /><span class="muted">${fmtMxn(mxn)}, 1–2 people</span>`;
}

export const tourDetails: TourDetail[] = [
	{
		"slug": "san-cristobal",
		"kind": "day",
		"title": "San Cristóbal de las Casas",
		"metaDescription": "A birding day tour from San Cristóbal de las Casas into pine-oak and cloud forest at 2,200 m, for Pink-headed Warbler, Wine-throated Hummingbird and more.",
		"hero": asset("images/sabes_aves_pink-headed_warbler-A0xjy2JlD8TLpRLX-full.webp"),
		"heroFocus": "50% 40%",
		"facts": [
			{
				"label": "Duration",
				"value": "~5–6 hours birding"
			},
			{
				"label": "Price",
				"value": priceFact("san-cristobal")
			},
			{
				"label": "Included",
				"value": "Guiding, transport, entrances"
			},
			{
				"label": "Pick-up",
				"value": "San Cristóbal de las Casas"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/sabes_aves_pink-headed_warbler-A0xjy2JlD8TLpRLX-thumb.webp"),
				"full": asset("images/sabes_aves_pink-headed_warbler-A0xjy2JlD8TLpRLX-full.webp"),
				"alt": "Pink-headed Warbler",
				"caption": "Pink-headed Warbler"
			},
			{
				"thumb": asset("images/sabes_aves_wine-thorated_hummingbird-1-AoPJBzjDE8c8XVez-thumb.webp"),
				"full": asset("images/sabes_aves_wine-thorated_hummingbird-1-AoPJBzjDE8c8XVez-full.webp"),
				"alt": "Wine-throated Hummingbird",
				"caption": "Wine-throated Hummingbird"
			},
			{
				"thumb": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-thumb.webp"),
				"full": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-full.webp"),
				"alt": "Blue-throated Motmot",
				"caption": "Blue-throated Motmot"
			},
			{
				"thumb": asset("images/saves_aves_golden-cheeked_warbler-fO82HsR2CVu7j9hq-thumb.webp"),
				"full": asset("images/saves_aves_golden-cheeked_warbler-fO82HsR2CVu7j9hq-full.webp"),
				"alt": "Golden-cheeked Warbler",
				"caption": "Golden-cheeked Warbler"
			},
			{
				"thumb": asset("images/red-faced-warbler-m2Wa3zBX1PiLDJw9-thumb.webp"),
				"full": asset("images/red-faced-warbler-m2Wa3zBX1PiLDJw9-full.webp"),
				"alt": "Red-faced Warbler",
				"caption": "Red-faced Warbler"
			},
			{
				"thumb": asset("images/sabes_aves_rufous-browed_wren-ozWNJPc9Zns8f5zO-thumb.webp"),
				"full": asset("images/sabes_aves_rufous-browed_wren-ozWNJPc9Zns8f5zO-full.webp"),
				"alt": "Rufous-browed Wren",
				"caption": "Rufous-browed Wren"
			},
			{
				"thumb": asset("images/sabes_aves_basilina_leucotis-KRKtKHveZzcPOm7i-thumb.webp"),
				"full": asset("images/sabes_aves_basilina_leucotis-KRKtKHveZzcPOm7i-full.webp"),
				"alt": "White-eared Hummingbird",
				"caption": "White-eared Hummingbird"
			},
			{
				"thumb": asset("images/sabes_aves_rivolis_hummingbird-4K4YnfKdpJWaTbqo-thumb.webp"),
				"full": asset("images/sabes_aves_rivolis_hummingbird-4K4YnfKdpJWaTbqo-full.webp"),
				"alt": "Rivoli's Hummingbird",
				"caption": "Rivoli's Hummingbird"
			},
			{
				"thumb": asset("images/myioborus_miniatus-mv021oK5pNcWexMQ-thumb.webp"),
				"full": asset("images/myioborus_miniatus-mv021oK5pNcWexMQ-full.webp"),
				"alt": "Slate-throated Redstart",
				"caption": "Slate-throated Redstart"
			},
			{
				"thumb": asset("images/rose-throated-becarad-A1aPGVEonbhDZBaW-thumb.webp"),
				"full": asset("images/rose-throated-becarad-A1aPGVEonbhDZBaW-full.webp"),
				"alt": "Rose-throated Becard",
				"caption": "Rose-throated Becard"
			},
			{
				"thumb": asset("images/sabes_aves_rufous-collared_sparrow-GqOCJC9TabonSzXb-thumb.webp"),
				"full": asset("images/sabes_aves_rufous-collared_sparrow-GqOCJC9TabonSzXb-full.webp"),
				"alt": "Rufous-collared Sparrow",
				"caption": "Rufous-collared Sparrow"
			},
			{
				"thumb": asset("images/cloud-forest-birding-montetik-viewpoint-profile-m6L2jlGWKxSEPljw-thumb.webp"),
				"full": asset("images/cloud-forest-birding-montetik-viewpoint-profile-m6L2jlGWKxSEPljw-full.webp"),
				"alt": "Cloud forest at the Montetik viewpoint",
				"caption": "Cloud forest at the Montetik viewpoint",
				"place": true
			},
			{
				"thumb": asset("images/garnet-throated-hummingbird-andres-1-thumb.webp"),
				"full": asset("images/garnet-throated-hummingbird-andres-1-full.webp"),
				"alt": "Garnet-throated Hummingbird",
				"caption": "Garnet-throated Hummingbird",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/amethyst-throated-mountain-gem-andres-1-thumb.webp"),
				"full": asset("images/amethyst-throated-mountain-gem-andres-1-full.webp"),
				"alt": "Amethyst-throated Mountain-gem",
				"caption": "Amethyst-throated Mountain-gem",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/rufous-collared-robin-andres-1-thumb.webp"),
				"full": asset("images/rufous-collared-robin-andres-1-full.webp"),
				"alt": "Rufous-collared Robin",
				"caption": "Rufous-collared Robin",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/golden-browed-warbler-andres-1-thumb.webp"),
				"full": asset("images/golden-browed-warbler-andres-1-full.webp"),
				"alt": "Golden-browed Warbler",
				"caption": "Golden-browed Warbler",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/mountain-trogon-M4lDamBkHGnFnPex-thumb.webp"),
				"full": asset("images/mountain-trogon-M4lDamBkHGnFnPex-full.webp"),
				"alt": "Mountain Trogon",
				"caption": "Mountain Trogon",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-thumb.webp"),
				"full": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-full.webp"),
				"alt": "Unicolored Jay",
				"caption": "Unicolored Jay"
			},
			{
				"thumb": asset("images/bearded-screech-owl-B5Fngu1MgWbNIBDY-thumb.webp"),
				"full": asset("images/bearded-screech-owl-B5Fngu1MgWbNIBDY-full.webp"),
				"alt": "Bearded Screech-Owl",
				"caption": "Bearded Screech-Owl",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/black-capped-swallow-vYDUGfI4yq2m07pL-thumb.webp"),
				"full": asset("images/black-capped-swallow-vYDUGfI4yq2m07pL-full.webp"),
				"alt": "Black-capped Swallow",
				"caption": "Black-capped Swallow",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/guatemalan-flicker-andres-1-thumb.webp"),
				"full": asset("images/guatemalan-flicker-andres-1-full.webp"),
				"alt": "Guatemalan Flicker",
				"caption": "Guatemalan Flicker",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/cinnamon-bellied-flowerpiercer-andres-1-thumb.webp"),
				"full": asset("images/cinnamon-bellied-flowerpiercer-andres-1-full.webp"),
				"alt": "Cinnamon-bellied Flowerpiercer",
				"caption": "Cinnamon-bellied Flowerpiercer",
				"credit": "Andrés Ornelas"
			}
		],
		"habitat": "Pine-oak & cloud forest · 2,200 m",
		"tagline": "Highland endemics",
		"intro": [
			"At 2,200 m and surrounded by pine-oak and cloud forest, San Cristóbal de las Casas is the ideal place to look for the endangered Pink-headed Warbler, as well as the migratory Golden-cheeked Warbler and the altitudinal migrant Wine-throated Hummingbird.",
			"On our day tours in the area we typically travel to a communal-land pine-oak reserve, the last remnants of cloud forest in San Cristóbal, with the option to visit urban birding spots overlooking the city, and private properties exclusive to Cardellina. Between them we find hummingbirds, warblers, jays and more, taking in migrants, residents and endemics."
		],
		"targets": [
			"Pink-headed Warbler",
			"Blue-throated Motmot",
			"Wine-throated Hummingbird",
			"Garnet-throated Hummingbird",
			"Amethyst-throated Mountain-gem",
			"Singing Quail",
			"Bearded Screech-Owl",
			"Unspotted Saw-whet Owl",
			"Rufous-browed Wren",
			"Red-faced Warbler",
			"Golden-cheeked Warbler",
			"Unicolored Jay",
			"Black-throated Jay",
			"Azure-crowned Hummingbird",
			"White-eared Hummingbird",
			"Mountain Trogon"
		]
	},
	{
		"slug": "palenque",
		"kind": "day",
		"title": "Palenque",
		"metaDescription": "Birding at Palenque, from sunrise around the ruins to rainforest trails and hummingbird feeders, for Keel-billed Toucan, Scarlet Macaw and King Vulture.",
		"hero": asset("images/palenq-Yle4qa7Q10t5Q9gk-full.webp"),
		"heroFocus": "50% 50%",
		"facts": [
			{
				"label": "Duration",
				"value": "~5–6 hours birding"
			},
			{
				"label": "Price",
				"value": priceFact("palenque")
			},
			{
				"label": "Included",
				"value": "Guiding"
			},
			{
				"label": "Extras",
				"value": "Park entrances, archaeological site visit"
			},
			{
				"label": "Pick-up",
				"value": "Palenque"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/white-necked-jacobin-AQEeDwNj9zFG7X57-thumb.webp"),
				"full": asset("images/white-necked-jacobin-AQEeDwNj9zFG7X57-full.webp"),
				"alt": "White-necked Jacobin",
				"caption": "White-necked Jacobin"
			},
			{
				"thumb": asset("images/white-necked-jacobin-female-Yan0qorZz9t99oea-thumb.webp"),
				"full": asset("images/white-necked-jacobin-female-Yan0qorZz9t99oea-full.webp"),
				"alt": "White-necked Jacobin (female)",
				"caption": "White-necked Jacobin (female)"
			},
			{
				"thumb": asset("images/gartered-trogon-intense-Yg2qzJnl2RCoEXwK-thumb.webp"),
				"full": asset("images/gartered-trogon-intense-Yg2qzJnl2RCoEXwK-full.webp"),
				"alt": "Gartered Trogon",
				"caption": "Gartered Trogon"
			},
			{
				"thumb": asset("images/collared-aracari-photo_-jaime-pa-c-rez-AMq1q4LoPbF5nQvP-thumb.webp"),
				"full": asset("images/collared-aracari-photo_-jaime-pa-c-rez-AMq1q4LoPbF5nQvP-full.webp"),
				"alt": "Collared Aracari",
				"caption": "Collared Aracari"
			},
			{
				"thumb": asset("images/1759259147499-YNqMPaEaERHeMOG8-thumb.webp"),
				"full": asset("images/1759259147499-YNqMPaEaERHeMOG8-full.webp"),
				"alt": "Red-capped Manakin",
				"caption": "Red-capped Manakin"
			},
			{
				"thumb": asset("images/palenq-Yle4qa7Q10t5Q9gk-thumb.webp"),
				"full": asset("images/palenq-Yle4qa7Q10t5Q9gk-full.webp"),
				"alt": "Rainforest around the ruins",
				"caption": "Rainforest around the ruins",
				"place": true
			},
			{
				"thumb": asset("images/1759259147357-Y4LPxjKeznsOKOKp-thumb.webp"),
				"full": asset("images/1759259147357-Y4LPxjKeznsOKOKp-full.webp"),
				"alt": "Keel-billed Toucan",
				"caption": "Keel-billed Toucan"
			},
			{
				"thumb": asset("images/black-headed-trogon-8fNX9TIpLIQYBb1q-thumb.webp"),
				"full": asset("images/black-headed-trogon-8fNX9TIpLIQYBb1q-full.webp"),
				"alt": "Black-headed Trogon",
				"caption": "Black-headed Trogon",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/king-vulture-andres-1-thumb.webp"),
				"full": asset("images/king-vulture-andres-1-full.webp"),
				"alt": "King Vulture",
				"caption": "King Vulture",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/black-cheeked-woodpecker-andres-1-thumb.webp"),
				"full": asset("images/black-cheeked-woodpecker-andres-1-full.webp"),
				"alt": "Black-cheeked Woodpecker",
				"caption": "Black-cheeked Woodpecker",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/scarlet-macaw-VuZUDrvypQ0vU3dv-thumb.webp"),
				"full": asset("images/scarlet-macaw-VuZUDrvypQ0vU3dv-full.webp"),
				"alt": "Scarlet Macaw",
				"caption": "Scarlet Macaw",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/long-billed-hermit-udoN9iLQ0FDb0kw7-thumb.webp"),
				"full": asset("images/long-billed-hermit-udoN9iLQ0FDb0kw7-full.webp"),
				"alt": "Long-billed Hermit",
				"caption": "Long-billed Hermit",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/chestnut-colored-woodpecker-fJveeYxWlhA8lIq5-thumb.webp"),
				"full": asset("images/chestnut-colored-woodpecker-fJveeYxWlhA8lIq5-full.webp"),
				"alt": "Chestnut-colored Woodpecker",
				"caption": "Chestnut-colored Woodpecker"
			},
			{
				"thumb": asset("images/white-bellied-emerald-cEQBTGN5POPqGI5S-thumb.webp"),
				"full": asset("images/white-bellied-emerald-cEQBTGN5POPqGI5S-full.webp"),
				"alt": "White-bellied Emerald",
				"caption": "White-bellied Emerald"
			},
			{
				"thumb": asset("images/orange-billed-sparrow-6rtCVugU4t4NXihw-thumb.webp"),
				"full": asset("images/orange-billed-sparrow-6rtCVugU4t4NXihw-full.webp"),
				"alt": "Orange-billed Sparrow",
				"caption": "Orange-billed Sparrow"
			},
			{
				"thumb": asset("images/tropical-royal-flycatcher-1-anIw6HaxJjuJCPks-thumb.webp"),
				"full": asset("images/tropical-royal-flycatcher-1-anIw6HaxJjuJCPks-full.webp"),
				"alt": "Tropical Royal Flycatcher",
				"caption": "Tropical Royal Flycatcher",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/rufous-tailed-jacamar-andres-1-thumb.webp"),
				"full": asset("images/rufous-tailed-jacamar-andres-1-full.webp"),
				"alt": "Rufous-tailed Jacamar",
				"caption": "Rufous-tailed Jacamar",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/montezuma-oropendola-andres-1-thumb.webp"),
				"full": asset("images/montezuma-oropendola-andres-1-full.webp"),
				"alt": "Montezuma Oropendola",
				"caption": "Montezuma Oropendola",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/violet-sabrewing-andres-1-thumb.webp"),
				"full": asset("images/violet-sabrewing-andres-1-full.webp"),
				"alt": "Violet Sabrewing",
				"caption": "Violet Sabrewing",
				"credit": "Andrés Ornelas"
			}
		],
		"habitat": "Tropical rainforest · Maya ruins",
		"tagline": "Lowland jungle",
		"intro": [
			"We begin just before sunrise, watching birds along the access road to the stunning Palenque archaeological ruins. Early highlights include Keel-billed Toucan, Black-cheeked Woodpecker, Black-headed Trogon, Slaty-tailed Trogon, Montezuma's Oropendola and Collared Aracari.",
			"Inside the park we explore the shadier forest trails, where targets include Orange-billed Sparrow, Red-capped Manakin, Rufous-tailed Jacamar, Tody Motmot, Kentucky Warbler, Tawny-winged Woodcreeper and Chestnut-colored Woodpecker.",
			"There's the option to enter the archaeological site if you haven't already, where we have chances at King Vulture, Double-toothed Kite and other soaring raptors.",
			"We finish near our favourite hummingbird feeders, where it's possible to see White-necked Jacobin, White-bellied Emerald, Emerald-chinned Hummingbird, Long-billed Hermit, Wedge-tailed Sabrewing and Violet Sabrewing."
		],
		"targets": [
			"Keel-billed Toucan",
			"Black-cheeked Woodpecker",
			"Black-headed Trogon",
			"Slaty-tailed Trogon",
			"Montezuma's Oropendola",
			"Collared Aracari",
			"Orange-billed Sparrow",
			"Red-capped Manakin",
			"Rufous-tailed Jacamar",
			"Tody Motmot",
			"Kentucky Warbler",
			"Tawny-winged Woodcreeper",
			"Chestnut-colored Woodpecker",
			"King Vulture",
			"Double-toothed Kite",
			"White-necked Jacobin",
			"White-bellied Emerald",
			"Emerald-chinned Hummingbird",
			"Long-billed Hermit",
			"Wedge-tailed Sabrewing",
			"Violet Sabrewing"
		]
	},
	{
		"slug": "sumidero-canyon",
		"kind": "day",
		"title": "Sumidero Canyon",
		"metaDescription": "A Sumidero Canyon birding tour from San Cristóbal or Tuxtla: dry forest at the viewpoints for Belted Flycatcher, Slender Sheartail and Bar-winged Oriole.",
		"hero": asset("images/sabes_aves_canon_del_sumidero-mePJl0M91pTLG4Ja-full.webp"),
		"heroFocus": "50% 50%",
		"facts": [
			{
				"label": "Duration",
				"value": "~5–6 hours birding"
			},
			{
				"label": "Price",
				"value": priceFact("sumidero-canyon")
			},
			{
				"label": "Included",
				"value": "Guiding, transport, entrances"
			},
			{
				"label": "Pick-up",
				"value": "San Cristóbal de las Casas (1 hr transfer) / Tuxtla Gutiérrez"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/sabes_aves_canon_del_sumidero-mePJl0M91pTLG4Ja-thumb.webp"),
				"full": asset("images/sabes_aves_canon_del_sumidero-mePJl0M91pTLG4Ja-full.webp"),
				"alt": "Sumidero Canyon",
				"caption": "Sumidero Canyon",
				"place": true
			},
			{
				"thumb": asset("images/belted-flycatcher-great-photo-iZzV6wprekrFaMzq-thumb.webp"),
				"full": asset("images/belted-flycatcher-great-photo-iZzV6wprekrFaMzq-full.webp"),
				"alt": "Belted Flycatcher",
				"caption": "Belted Flycatcher"
			},
			{
				"thumb": asset("images/russet-crowned-motmot-AR0MD0JLlJi4JGXO-thumb.webp"),
				"full": asset("images/russet-crowned-motmot-AR0MD0JLlJi4JGXO-full.webp"),
				"alt": "Russet-crowned Motmot",
				"caption": "Russet-crowned Motmot"
			},
			{
				"thumb": asset("images/banded-wren-YanqLvXMD1UNgz3v-thumb.webp"),
				"full": asset("images/banded-wren-YanqLvXMD1UNgz3v-full.webp"),
				"alt": "Banded Wren",
				"caption": "Banded Wren"
			},
			{
				"thumb": asset("images/blue-and-white-mockingbird-1-NCnEIapZ3vpQC2sm-thumb.webp"),
				"full": asset("images/blue-and-white-mockingbird-1-NCnEIapZ3vpQC2sm-full.webp"),
				"alt": "Blue-and-white Mockingbird",
				"caption": "Blue-and-white Mockingbird"
			},
			{
				"thumb": asset("images/white-throated-magpie-jay-4ffUHK2dtXrFJStK-thumb.webp"),
				"full": asset("images/white-throated-magpie-jay-4ffUHK2dtXrFJStK-full.webp"),
				"alt": "White-throated Magpie-Jay",
				"caption": "White-throated Magpie-Jay"
			},
			{
				"thumb": asset("images/white-tipped-dove-mccoQMMMqHQh5lRi-thumb.webp"),
				"full": asset("images/white-tipped-dove-mccoQMMMqHQh5lRi-full.webp"),
				"alt": "White-tipped Dove",
				"caption": "White-tipped Dove"
			},
			{
				"thumb": asset("images/townsend-s-warbler-4n0x0K8n4youCbQE-thumb.webp"),
				"full": asset("images/townsend-s-warbler-4n0x0K8n4youCbQE-full.webp"),
				"alt": "Townsend's Warbler",
				"caption": "Townsend's Warbler"
			},
			{
				"thumb": asset("images/merlin-QepCw15OZpgUuZuE-thumb.webp"),
				"full": asset("images/merlin-QepCw15OZpgUuZuE-full.webp"),
				"alt": "Merlin",
				"caption": "Merlin"
			},
			{
				"thumb": asset("images/gray-collared-becard-KpdJ5QKgEmAxvp3r-thumb.webp"),
				"full": asset("images/gray-collared-becard-KpdJ5QKgEmAxvp3r-full.webp"),
				"alt": "Gray-collared Becard",
				"caption": "Gray-collared Becard"
			},
			{
				"thumb": asset("images/fan-tailed-warbler-NpvZdySIwrPR9t9N-thumb.webp"),
				"full": asset("images/fan-tailed-warbler-NpvZdySIwrPR9t9N-full.webp"),
				"alt": "Fan-tailed Warbler",
				"caption": "Fan-tailed Warbler"
			},
			{
				"thumb": asset("images/gartered-trogon-mP432bzGwoUoL9jv-thumb.webp"),
				"full": asset("images/gartered-trogon-mP432bzGwoUoL9jv-full.webp"),
				"alt": "Gartered Trogon",
				"caption": "Gartered Trogon"
			},
			{
				"thumb": asset("images/feizal-and-valente-birdwatching-at-sumidero-canyon-AE0P0plDJlTR6J5M-thumb.webp"),
				"full": asset("images/feizal-and-valente-birdwatching-at-sumidero-canyon-AE0P0plDJlTR6J5M-full.webp"),
				"alt": "Birding the canyon rim",
				"caption": "Birding the canyon rim"
			},
			{
				"thumb": asset("images/lesser-ground-cuckoo-sergio-thumb.webp"),
				"full": asset("images/lesser-ground-cuckoo-sergio-full.webp"),
				"alt": "Lesser Ground-Cuckoo",
				"caption": "Lesser Ground-Cuckoo",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/slender-sheartail-andres-1-thumb.webp"),
				"full": asset("images/slender-sheartail-andres-1-full.webp"),
				"alt": "Slender Sheartail",
				"caption": "Slender Sheartail",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/plain-capped-starthroat-andres-1-thumb.webp"),
				"full": asset("images/plain-capped-starthroat-andres-1-full.webp"),
				"alt": "Plain-capped Starthroat",
				"caption": "Plain-capped Starthroat",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/green-jay-YyvZrOK740uXWDkj-thumb.webp"),
				"full": asset("images/green-jay-YyvZrOK740uXWDkj-full.webp"),
				"alt": "Green Jay",
				"caption": "Green Jay",
				"credit": "Nagi Aboulenein"
			},
			{
				"thumb": asset("images/green-fronted-hummingbird-sergio-thumb.webp"),
				"full": asset("images/green-fronted-hummingbird-sergio-full.webp"),
				"alt": "Green-fronted Hummingbird",
				"caption": "Green-fronted Hummingbird",
				"credit": "Sergio Gómez Villaverde"
			}
		],
		"habitat": "Deciduous forest · 1,000 m above the river",
		"tagline": "Birding above the canyon",
		"intro": [
			"A full morning at the Sumidero Canyon viewpoints, 1,000 m above the Grijalva River, with excellent birding across this deciduous forest environment and its remarkable range of species.",
			"Target species include Flammulated Flycatcher, Blue Seedeater, Bar-winged Oriole, Belted Flycatcher, Red-breasted Chat and Slender Sheartail. We also have good chances at Plain-capped Starthroat, Lesser Ground-Cuckoo, Varied Bunting, Pheasant Cuckoo, Russet-crowned Motmot, Green Jay, Olive Sparrow, Mexican Fan-tailed Warbler and White-throated Magpie-Jay.",
			"We spend time enjoying the views as well as working the varying habitats as the sun rises over this underappreciated gem in Chiapas."
		],
		"targets": [
			"Flammulated Flycatcher",
			"Blue Seedeater",
			"Bar-winged Oriole",
			"Belted Flycatcher",
			"Red-breasted Chat",
			"Slender Sheartail",
			"Plain-capped Starthroat",
			"Lesser Ground-Cuckoo",
			"Varied Bunting",
			"Pheasant Cuckoo",
			"Russet-crowned Motmot",
			"Green Jay",
			"Olive Sparrow",
			"Mexican Fan-tailed Warbler",
			"White-throated Magpie-Jay"
		]
	},
	{
		"slug": "comitan",
		"kind": "day",
		"title": "Comitán",
		"metaDescription": "A Comitán birding tour: the Tenam Puente Maya ruins, cypresses at Tzimol and the Comitán wetlands, for Slender Sheartail, Belted Flycatcher and more.",
		"hero": asset("images/tenam-puente-m6Ljg0VxNXhzeewd-full.webp"),
		"heroFocus": "50% 50%",
		"facts": [
			{
				"label": "Duration",
				"value": "~5–6 hours birding"
			},
			{
				"label": "Price",
				"value": priceFact("comitan")
			},
			{
				"label": "Included",
				"value": "Guiding, transport, entrances"
			},
			{
				"label": "Pick-up",
				"value": "Comitán de Domínguez"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/slender-sheartail-andres-2-thumb.webp"),
				"full": asset("images/slender-sheartail-andres-2-full.webp"),
				"alt": "Slender Sheartail",
				"caption": "Slender Sheartail",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/slender-sheartail-andres-3-thumb.webp"),
				"full": asset("images/slender-sheartail-andres-3-full.webp"),
				"alt": "Slender Sheartail (female)",
				"caption": "Slender Sheartail (female)",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/saves_aves_belted_flyctacher-yle4qopkavupwgkq_le_upscale_prime_light_ai_30-W0ccOL9OyvD1PW60-thumb.webp"),
				"full": asset("images/saves_aves_belted_flyctacher-yle4qopkavupwgkq_le_upscale_prime_light_ai_30-W0ccOL9OyvD1PW60-full.webp"),
				"alt": "Belted Flycatcher",
				"caption": "Belted Flycatcher"
			},
			{
				"thumb": asset("images/yellow-grosbeak-EBPvotaS7J1A3VuE-thumb.webp"),
				"full": asset("images/yellow-grosbeak-EBPvotaS7J1A3VuE-full.webp"),
				"alt": "Yellow Grosbeak",
				"caption": "Yellow Grosbeak"
			},
			{
				"thumb": asset("images/green-jay-YyvZrOK740uXWDkj-thumb.webp"),
				"full": asset("images/green-jay-YyvZrOK740uXWDkj-full.webp"),
				"alt": "Green Jay",
				"caption": "Green Jay"
			},
			{
				"thumb": asset("images/tenam-puente-m6Ljg0VxNXhzeewd-thumb.webp"),
				"full": asset("images/tenam-puente-m6Ljg0VxNXhzeewd-full.webp"),
				"alt": "Tenam Puente ruins",
				"caption": "Tenam Puente ruins",
				"place": true
			},
			{
				"thumb": asset("images/lesser-roadrunner-sergio-thumb.webp"),
				"full": asset("images/lesser-roadrunner-sergio-full.webp"),
				"alt": "Lesser Roadrunner",
				"caption": "Lesser Roadrunner",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/blue-and-white-mockingbird-2-XpFHUZKbXKFSe1oj-thumb.webp"),
				"full": asset("images/blue-and-white-mockingbird-2-XpFHUZKbXKFSe1oj-full.webp"),
				"alt": "Blue-and-white Mockingbird",
				"caption": "Blue-and-white Mockingbird",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/white-tailed-kite-UDrixPz9z9AO6Ugu-thumb.webp"),
				"full": asset("images/white-tailed-kite-UDrixPz9z9AO6Ugu-full.webp"),
				"alt": "White-tailed Kite",
				"caption": "White-tailed Kite",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/canivets-emerald-andres-1-thumb.webp"),
				"full": asset("images/canivets-emerald-andres-1-full.webp"),
				"alt": "Canivet's Emerald",
				"caption": "Canivet's Emerald",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/russet-crowned-motmot-AR0MD0JLlJi4JGXO-thumb.webp"),
				"full": asset("images/russet-crowned-motmot-AR0MD0JLlJi4JGXO-full.webp"),
				"alt": "Russet-crowned Motmot",
				"caption": "Russet-crowned Motmot"
			},
			{
				"thumb": asset("images/rock-wren-andres-1-thumb.webp"),
				"full": asset("images/rock-wren-andres-1-full.webp"),
				"alt": "Rock Wren",
				"caption": "Rock Wren",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/botteris-sparrow-andres-1-thumb.webp"),
				"full": asset("images/botteris-sparrow-andres-1-full.webp"),
				"alt": "Botteri's Sparrow",
				"caption": "Botteri's Sparrow",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/guatemalan-flicker-andres-1-thumb.webp"),
				"full": asset("images/guatemalan-flicker-andres-1-full.webp"),
				"alt": "Guatemalan Flicker",
				"caption": "Guatemalan Flicker",
				"credit": "Andrés Ornelas"
			}
		],
		"habitat": "Pine-oak, dry forest & wetland",
		"tagline": "Mayan temples & wetlands",
		"intro": [
			"One of the most underrated birding sites in Chiapas, Comitán offers endemic species alongside archaeological ruins, wetland birding and a genuinely off-the-beaten-track day.",
			"An early start at the Tenam Puente Maya ruins, a beautiful site for birding at the transition between pine-oak and tropical deciduous forest. Chances at quasi-endemics such as Slender Sheartail and Belted Flycatcher, plus Rock Wren, Botteri's Sparrow, Azure-crowned Hummingbird, Blue-and-white Mockingbird and Lesser Roadrunner.",
			"We continue to lower elevations at the picturesque town of Tzimol, where ancient cypress trees host Green Jay, Russet-crowned Motmot, Yellow Grosbeak, Canivet's Emerald and Bar-winged Oriole.",
			"We finish at the wetlands of Comitán, with good chances at White-tailed Kite, White-tailed Hawk, Sora, Grass Wren, Pied-billed Grebe, Black-bellied Whistling-Duck, Tricolored Heron and Lesser Nighthawk."
		],
		"targets": [
			"Slender Sheartail",
			"Belted Flycatcher",
			"Rock Wren",
			"Botteri's Sparrow",
			"Azure-crowned Hummingbird",
			"Blue-and-white Mockingbird",
			"Lesser Roadrunner",
			"Green Jay",
			"Russet-crowned Motmot",
			"Yellow Grosbeak",
			"Canivet's Emerald",
			"Bar-winged Oriole",
			"White-tailed Kite",
			"White-tailed Hawk",
			"Sora",
			"Grass Wren",
			"Pied-billed Grebe",
			"Black-bellied Whistling-Duck",
			"Tricolored Heron",
			"Lesser Nighthawk"
		]
	},
	{
		"slug": "montebello-lakes",
		"kind": "day",
		"title": "Montebello Lakes",
		"hero": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-full.webp"),
		"heroFocus": "10% 20%",
		"facts": [
			{
				"label": "Duration",
				"value": "~5–6 hours birding"
			},
			{
				"label": "Price",
				"value": priceFact("montebello-lakes")
			},
			{
				"label": "Included",
				"value": "Guiding, transport from Comitán, entrances"
			},
			{
				"label": "Pick-up",
				"value": "Comitán de Domínguez"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-thumb.webp"),
				"full": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-full.webp"),
				"alt": "Resplendent Quetzal",
				"caption": "Resplendent Quetzal"
			},
			{
				"thumb": asset("images/slate-colored-solitaire-ED5x0xZ5NKF6Z27s-thumb.webp"),
				"full": asset("images/slate-colored-solitaire-ED5x0xZ5NKF6Z27s-full.webp"),
				"alt": "Slate-colored Solitaire",
				"caption": "Slate-colored Solitaire",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/black-headed-nightingale-thrush-nTqJPgsmKfcxaxAu-thumb.webp"),
				"full": asset("images/black-headed-nightingale-thrush-nTqJPgsmKfcxaxAu-full.webp"),
				"alt": "Black-headed Nightingale-Thrush",
				"caption": "Black-headed Nightingale-Thrush",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/green-throated-mountain-gem-1-BsIEUutE5zt2I5cS-thumb.webp"),
				"full": asset("images/green-throated-mountain-gem-1-BsIEUutE5zt2I5cS-full.webp"),
				"alt": "Green-throated Mountain-gem",
				"caption": "Green-throated Mountain-gem",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/osprey-Y4LxML4DgKIOb7R0-thumb.webp"),
				"full": asset("images/osprey-Y4LxML4DgKIOb7R0-full.webp"),
				"alt": "Osprey",
				"caption": "Osprey"
			},
			{
				"thumb": asset("images/collared-trogon-andres-1-thumb.webp"),
				"full": asset("images/collared-trogon-andres-1-full.webp"),
				"alt": "Collared Trogon",
				"caption": "Collared Trogon",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/brown-backed-solitaire-andres-1-thumb.webp"),
				"full": asset("images/brown-backed-solitaire-andres-1-full.webp"),
				"alt": "Brown-backed Solitaire",
				"caption": "Brown-backed Solitaire",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/orange-billed-nightingale-thrush-andres-1-thumb.webp"),
				"full": asset("images/orange-billed-nightingale-thrush-andres-1-full.webp"),
				"alt": "Orange-billed Nightingale-Thrush",
				"caption": "Orange-billed Nightingale-Thrush",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/azure-hooded-jay-w6Bqp2psIEeDOfzQ-thumb.webp"),
				"full": asset("images/azure-hooded-jay-w6Bqp2psIEeDOfzQ-full.webp"),
				"alt": "Azure-hooded Jay",
				"caption": "Azure-hooded Jay",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-thumb.webp"),
				"full": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-full.webp"),
				"alt": "Unicolored Jay",
				"caption": "Unicolored Jay"
			},
			{
				"thumb": asset("images/flame-colored-tanager-sergio-thumb.webp"),
				"full": asset("images/flame-colored-tanager-sergio-full.webp"),
				"alt": "Flame-colored Tanager",
				"caption": "Flame-colored Tanager",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-thumb.webp"),
				"full": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-full.webp"),
				"alt": "Blue-throated Motmot",
				"caption": "Blue-throated Motmot"
			},
			{
				"thumb": asset("images/rufous-browed-wren-3phBg9ChWPaz4qiV-thumb.webp"),
				"full": asset("images/rufous-browed-wren-3phBg9ChWPaz4qiV-full.webp"),
				"alt": "Rufous-browed Wren",
				"caption": "Rufous-browed Wren"
			},
			{
				"thumb": asset("images/northern-emerald-toucanet-andres-1-thumb.webp"),
				"full": asset("images/northern-emerald-toucanet-andres-1-full.webp"),
				"alt": "Northern Emerald-Toucanet",
				"caption": "Northern Emerald-Toucanet",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/strong-billed-woodcreeper-andres-1-thumb.webp"),
				"full": asset("images/strong-billed-woodcreeper-andres-1-full.webp"),
				"alt": "Strong-billed Woodcreeper",
				"caption": "Strong-billed Woodcreeper",
				"credit": "Andrés Ornelas"
			}
		],
		"habitat": "Pine-oak & cloud forest · lakes",
		"tagline": "Highland forest & quetzals",
		"intro": [
			"The forested lakes of Montebello sit right on the Guatemalan border, an hour from Comitán, with pine-oak and cloud forest running down to the water's edge. We collect you from your accommodation early and time our arrival for first light, which is when the Resplendent Quetzal is most active and the reason the day starts when it does.",
			"The Camino de Cinco Lagos is the heart of the morning. Along it we look for Azure-hooded Jay, Northern Emerald-Toucanet, Black-throated Jay and Strong-billed Woodcreeper, with Slate-colored Solitaire and Black-headed Nightingale-Thrush singing from cover, Barred Parakeets going over, and Common Chlorospingus and Gray-breasted Wood-Wren working the understorey.",
			"We carry on to the lake at El Pojoj, where the cast changes: Green-throated Mountain-gem and Collared Trogon, Brown-backed Solitaire and Orange-billed Nightingale-Thrush, Black-throated Green Warbler among the wintering birds, and Plain Chachalaca in the canopy.",
			"Lunch is local, with homemade tortillas, looking out over the crystalline lakes while Unicolored Jays, Yellow-backed Orioles and Grace's Warbler move through the trees around the table.",
			"The afternoon depends on the weather. Either the archaeological site at Chinkultic, for Cabanis's Wren, White-tailed Hawk and White-tipped Dove alongside the view from the top of the pyramids; or the nearby wetlands, for Osprey, Wood Stork, Pinnated Bittern, Black-bellied Whistling-Duck, Belted Kingfisher, Vermilion and Scissor-tailed Flycatcher, Common Moorhen, Common Yellowthroat and Grass Wren. Either way we return to Comitán at the end of the day."
		],
		"targets": [
			"Resplendent Quetzal",
			"Azure-hooded Jay",
			"Northern Emerald-Toucanet",
			"Black-throated Jay",
			"Strong-billed Woodcreeper",
			"Slate-colored Solitaire",
			"Common Chlorospingus",
			"Gray-breasted Wood-Wren",
			"Black-headed Nightingale-Thrush",
			"Barred Parakeet",
			"Green-throated Mountain-gem",
			"Brown-backed Solitaire",
			"Collared Trogon",
			"Orange-billed Nightingale-Thrush",
			"Black-throated Green Warbler",
			"Plain Chachalaca",
			"Unicolored Jay",
			"Yellow-backed Oriole",
			"Grace's Warbler",
			"Cabanis's Wren",
			"White-tailed Hawk",
			"White-tipped Dove",
			"Osprey",
			"Belted Kingfisher",
			"Wood Stork",
			"Pinnated Bittern",
			"Black-bellied Whistling-Duck",
			"Scissor-tailed Flycatcher",
			"Vermilion Flycatcher",
			"Common Moorhen",
			"Common Yellowthroat",
			"Grass Wren"
		]
	},
	{
		"slug": "la-sepultura",
		"kind": "day",
		"title": "La Sepultura",
		"hero": asset("images/5a00c77407956732f80e74b002410be9-mk3qQ8RrkvuyPp7o-full.webp"),
		"heroFocus": "50% 16%",
		"facts": [
			{
				"label": "Duration",
				"value": "~5–6 hours birding"
			},
			{
				"label": "Price",
				"value": priceFact("la-sepultura")
			},
			{
				"label": "Included",
				"value": "Guiding, transport, entrances"
			},
			{
				"label": "Pick-up",
				"value": "San Cristóbal de las Casas / Tuxtla Gutiérrez"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/5a00c77407956732f80e74b002410be9-mk3qQ8RrkvuyPp7o-thumb.webp"),
				"full": asset("images/5a00c77407956732f80e74b002410be9-mk3qQ8RrkvuyPp7o-full.webp"),
				"alt": "Rose-bellied Bunting",
				"caption": "Rose-bellied Bunting"
			},
			{
				"thumb": asset("images/orange-breasted-bunting-sergio-thumb.webp"),
				"full": asset("images/orange-breasted-bunting-sergio-full.webp"),
				"alt": "Orange-breasted Bunting",
				"caption": "Orange-breasted Bunting",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/citreoline-trogon-sergio-thumb.webp"),
				"full": asset("images/citreoline-trogon-sergio-full.webp"),
				"alt": "Citreoline Trogon",
				"caption": "Citreoline Trogon",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/green-fronted-hummingbird-sergio-thumb.webp"),
				"full": asset("images/green-fronted-hummingbird-sergio-full.webp"),
				"alt": "Green-fronted Hummingbird",
				"caption": "Green-fronted Hummingbird",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/cinnamon-tailed-sparrow-sergio-thumb.webp"),
				"full": asset("images/cinnamon-tailed-sparrow-sergio-full.webp"),
				"alt": "Cinnamon-tailed Sparrow",
				"caption": "Cinnamon-tailed Sparrow",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/long-tailed-manakin-photo_-jaime-pa-c-rez-AoPWPGpV7yI0kkl5-thumb.webp"),
				"full": asset("images/long-tailed-manakin-photo_-jaime-pa-c-rez-AoPWPGpV7yI0kkl5-full.webp"),
				"alt": "Long-tailed Manakin",
				"caption": "Long-tailed Manakin",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/west-mexican-chachalaca-andres-1-thumb.webp"),
				"full": asset("images/west-mexican-chachalaca-andres-1-full.webp"),
				"alt": "West Mexican Chachalaca",
				"caption": "West Mexican Chachalaca",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/white-throated-magpie-jay-4ffUHK2dtXrFJStK-thumb.webp"),
				"full": asset("images/white-throated-magpie-jay-4ffUHK2dtXrFJStK-full.webp"),
				"alt": "White-throated Magpie-Jay",
				"caption": "White-throated Magpie-Jay"
			},
			{
				"thumb": asset("images/lesser-ground-cuckoo-sergio-thumb.webp"),
				"full": asset("images/lesser-ground-cuckoo-sergio-full.webp"),
				"alt": "Lesser Ground-Cuckoo",
				"caption": "Lesser Ground-Cuckoo",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/yellow-winged-cacique-si9c5eXF04ZJMbgB-thumb.webp"),
				"full": asset("images/yellow-winged-cacique-si9c5eXF04ZJMbgB-full.webp"),
				"alt": "Yellow-winged Cacique",
				"caption": "Yellow-winged Cacique",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/russet-crowned-motmot-AR0MD0JLlJi4JGXO-thumb.webp"),
				"full": asset("images/russet-crowned-motmot-AR0MD0JLlJi4JGXO-full.webp"),
				"alt": "Russet-crowned Motmot",
				"caption": "Russet-crowned Motmot"
			},
			{
				"thumb": asset("images/stripe-headed-sparrow-andres-1-thumb.webp"),
				"full": asset("images/stripe-headed-sparrow-andres-1-full.webp"),
				"alt": "Stripe-headed Sparrow",
				"caption": "Stripe-headed Sparrow",
				"credit": "Andrés Ornelas"
			}
		],
		"habitat": "Sierra Madre · dry to humid forest",
		"tagline": "Pacific-slope specialities",
		"intro": [
			"The Sierra Madre slopes on the Pacific side, ranging from dry lowland forest up into humid foothills, are the surest ground for the flagship Rose-bellied Bunting, alongside a fine run of west-Mexican specialities."
		],
		"targets": [
			"Rose-bellied Bunting",
			"Orange-breasted Bunting",
			"Long-tailed Manakin",
			"Citreoline Trogon",
			"Green-fronted Hummingbird",
			"Cinnamon-tailed Sparrow",
			"Great Swallow-tailed Swift"
		]
	},
	{
		"slug": "chiapas-highlights",
		"kind": "multi-day",
		"title": "Chiapas Highlights",
		"hero": asset("images/belted-flycatcher-great-photo-iZzV6wprekrFaMzq-card.webp"),
		"facts": [
			{
				"label": "Length",
				"value": "3-4 days"
			},
			{
				"label": "Focus",
				"value": "A taste of everything"
			},
			{
				"label": "Group",
				"value": "Small, private"
			},
			{
				"label": "Languages",
				"value": "English, Spanish, Dutch"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-thumb.webp"),
				"full": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-full.webp"),
				"alt": "Resplendent Quetzal",
				"caption": "Resplendent Quetzal"
			},
			{
				"thumb": asset("images/azure-hooded-jay-w6Bqp2psIEeDOfzQ-thumb.webp"),
				"full": asset("images/azure-hooded-jay-w6Bqp2psIEeDOfzQ-full.webp"),
				"alt": "Azure-hooded Jay",
				"caption": "Azure-hooded Jay",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/belted-flycatcher-great-photo-iZzV6wprekrFaMzq-thumb.webp"),
				"full": asset("images/belted-flycatcher-great-photo-iZzV6wprekrFaMzq-full.webp"),
				"alt": "Belted Flycatcher",
				"caption": "Belted Flycatcher"
			},
			{
				"thumb": asset("images/saves_aves_golden-cheeked_warbler-fO82HsR2CVu7j9hq-thumb.webp"),
				"full": asset("images/saves_aves_golden-cheeked_warbler-fO82HsR2CVu7j9hq-full.webp"),
				"alt": "Golden-cheeked Warbler",
				"caption": "Golden-cheeked Warbler"
			},		{
				"thumb": asset("images/mountain-trogon-2-SLizb4Wf8opo6wqS-thumb.webp"),
				"full": asset("images/mountain-trogon-2-SLizb4Wf8opo6wqS-full.webp"),
				"alt": "Mountain Trogon",
				"caption": "Mountain Trogon",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/pink-headed-warbler-2-PKTVisrKq3xo673F-thumb.webp"),
				"full": asset("images/pink-headed-warbler-2-PKTVisrKq3xo673F-full.webp"),
				"alt": "Pink-headed Warbler",
				"caption": "Pink-headed Warbler",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/crested-guan-2-IwURyHPiaRvtUSCZ-thumb.webp"),
				"full": asset("images/crested-guan-2-IwURyHPiaRvtUSCZ-full.webp"),
				"alt": "Crested Guan",
				"caption": "Crested Guan",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/rose-bellied-bunting-m2Wa32VjWETn9NkA-thumb.webp"),
				"full": asset("images/rose-bellied-bunting-m2Wa32VjWETn9NkA-full.webp"),
				"alt": "Rose-bellied Bunting",
				"caption": "Rose-bellied Bunting",
				"credit": "Nagi Aboulenein"
			},
			{
				"thumb": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-thumb.webp"),
				"full": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-full.webp"),
				"alt": "Unicolored Jay",
				"caption": "Unicolored Jay"
			},
			{
				"thumb": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-thumb.webp"),
				"full": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-full.webp"),
				"alt": "Blue-throated Motmot",
				"caption": "Blue-throated Motmot"
			},
			{
				"thumb": asset("images/slender-sheartail-qMw7TVBhS9Q1882N-thumb.webp"),
				"full": asset("images/slender-sheartail-qMw7TVBhS9Q1882N-full.webp"),
				"alt": "Slender Sheartail",
				"caption": "Slender Sheartail",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/bearded-screech-owl-B5Fngu1MgWbNIBDY-thumb.webp"),
				"full": asset("images/bearded-screech-owl-B5Fngu1MgWbNIBDY-full.webp"),
				"alt": "Bearded Screech-Owl",
				"caption": "Bearded Screech-Owl",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/collared-aracari-photo_-jaime-pa-c-rez-AMq1q4LoPbF5nQvP-thumb.webp"),
				"full": asset("images/collared-aracari-photo_-jaime-pa-c-rez-AMq1q4LoPbF5nQvP-full.webp"),
				"alt": "Collared Aracari",
				"caption": "Collared Aracari",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/keel-billed-toucan-N3wJ3xiANHuwBTFC-thumb.webp"),
				"full": asset("images/keel-billed-toucan-N3wJ3xiANHuwBTFC-full.webp"),
				"alt": "Keel-billed Toucan",
				"caption": "Keel-billed Toucan"
			},
			{
				"thumb": asset("images/ornate-hawk-eagle-mP4OGNwpvehoNJQq-thumb.webp"),
				"full": asset("images/ornate-hawk-eagle-mP4OGNwpvehoNJQq-full.webp"),
				"alt": "Ornate Hawk-Eagle",
				"caption": "Ornate Hawk-Eagle",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/rufous-browed-wren-3phBg9ChWPaz4qiV-thumb.webp"),
				"full": asset("images/rufous-browed-wren-3phBg9ChWPaz4qiV-full.webp"),
				"alt": "Rufous-browed Wren",
				"caption": "Rufous-browed Wren"
			},
			{
				"thumb": asset("images/black-capped-swallow-vYDUGfI4yq2m07pL-thumb.webp"),
				"full": asset("images/black-capped-swallow-vYDUGfI4yq2m07pL-full.webp"),
				"alt": "Black-capped Swallow",
				"caption": "Black-capped Swallow",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/orange-breasted-bunting-sergio-thumb.webp"),
				"full": asset("images/orange-breasted-bunting-sergio-full.webp"),
				"alt": "Orange-breasted Bunting",
				"caption": "Orange-breasted Bunting",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/citreoline-trogon-sergio-thumb.webp"),
				"full": asset("images/citreoline-trogon-sergio-full.webp"),
				"alt": "Citreoline Trogon",
				"caption": "Citreoline Trogon",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/cinnamon-tailed-sparrow-sergio-thumb.webp"),
				"full": asset("images/cinnamon-tailed-sparrow-sergio-full.webp"),
				"alt": "Cinnamon-tailed Sparrow",
				"caption": "Cinnamon-tailed Sparrow",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/navas-wren-sergio-thumb.webp"),
				"full": asset("images/navas-wren-sergio-full.webp"),
				"alt": "Nava's Wren",
				"caption": "Nava's Wren",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/garnet-throated-hummingbird-andres-1-thumb.webp"),
				"full": asset("images/garnet-throated-hummingbird-andres-1-full.webp"),
				"alt": "Garnet-throated Hummingbird",
				"caption": "Garnet-throated Hummingbird",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/long-tailed-manakin-tqWbPcfxlxP9AoST-thumb.webp"),
				"full": asset("images/long-tailed-manakin-tqWbPcfxlxP9AoST-full.webp"),
				"alt": "Long-tailed Manakin",
				"caption": "Long-tailed Manakin",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/white-throated-magpie-jay-4ffUHK2dtXrFJStK-thumb.webp"),
				"full": asset("images/white-throated-magpie-jay-4ffUHK2dtXrFJStK-full.webp"),
				"alt": "White-throated Magpie-Jay",
				"caption": "White-throated Magpie-Jay"
			}
		],
		"length": "3-4 days · A taste of everything",
		"summary": "A short trip that touches every side of Chiapas birding: the highland endemics around San Cristóbal, the cloud forest and border lakes of Montebello, and the dry-forest specialities of Sumidero Canyon, with an optional fourth day for the lowland forest of El Ocote and the Pacific slope at La Sepultura. The best introduction to the state for anyone short on time.",
		"draftNote": "This is a sample itinerary showing the kind of route we run. Exact days, sites and pace are tailored to your trip.",
		"headlineBirds": [
			"Pink-headed Warbler",
			"Resplendent Quetzal",
			"Belted Flycatcher",
			"Nava's Wren",
			"Azure-hooded Jay",
			"Rose-bellied Bunting",
			"Orange-breasted Bunting",
			"Blue-throated Motmot"
		],
		"days": [
			{
				"label": "Day 1",
				"title": "San Cristóbal → Tziscao",
				"body": [
					"A morning in the pine-oak forest close to your accommodation in San Cristóbal, with chances at the Northern Central American highland endemics. Then east to Tziscao, a small town on the Guatemalan border (3hr)."
				],
				"birds": [
					"Pink-headed Warbler",
					"Garnet-throated Hummingbird",
					"Rufous-browed Wren",
					"Golden-cheeked Warbler"
				],
				"stay": "Overnight · Tziscao"
			},
			{
				"label": "Day 2",
				"title": "Lagunas de Montebello",
				"body": [
					"A full morning in the cloud forest at Montebello, birding between the crystalline lakes that sit along the Guatemalan border. Lunch is traditional local food overlooking the water, then back to San Cristóbal (3hr)."
				],
				"birds": [
					"Resplendent Quetzal",
					"Azure-hooded Jay",
					"Black-throated Jay",
					"Yellow-throated Nightingale-Thrush",
					"Barred Parakeet"
				],
				"stay": "Overnight · San Cristóbal"
			},
			{
				"label": "Day 3",
				"title": "Sumidero Canyon",
				"body": [
					"Sumidero Canyon Park, an hour from San Cristóbal. We bird the entrance first for a handful of West Mexican endemics, then move up to the canyon viewpoints a thousand metres above the Grijalva river."
				],
				"birds": [
					"Slender Sheartail",
					"Belted Flycatcher",
					"Bar-winged Oriole",
					"Blue Seedeater",
					"Red-breasted Chat"
				],
				"stay": "Overnight · Ocozocoautla, or trip ends · San Cristóbal"
			},
			{
				"label": "Day 4",
				"title": "El Ocote & La Sepultura",
				"body": [
					"An endemics-heavy day, starting in lowland jungle for Nava's Wren, a micro-endemic that lives on limestone outcrops alongside toucans and tanagers.",
					"Then on to La Sepultura for more micro-endemics, Rose-bellied Bunting and Cinnamon-tailed Sparrow among them, before heading back to Tuxtla or San Cristóbal."
				],
				"birds": [
					"Nava's Wren",
					"Rose-bellied Bunting",
					"Orange-breasted Bunting",
					"Cinnamon-tailed Sparrow",
					"Citreoline Trogon",
					"Long-tailed Manakin",
					"Great Swallow-tailed Swift",
					"Keel-billed Toucan"
				],
				"stay": "Trip ends · Tuxtla or San Cristóbal"
			}
		]
	},
	{
		"slug": "volcano-endemics",
		"kind": "multi-day",
		"title": "Volcano Endemics",
		"hero": asset("images/horned-guan-mv02ExGWQJC0k2xv-card.webp"),
		"facts": [
			{
				"label": "Length",
				"value": "4 days"
			},
			{
				"label": "Focus",
				"value": "Pacific slope to the volcano"
			},
			{
				"label": "Group",
				"value": "Small, private"
			},
			{
				"label": "Languages",
				"value": "English, Spanish, Dutch"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/horned-guan-mv02ExGWQJC0k2xv-thumb.webp"),
				"full": asset("images/horned-guan-mv02ExGWQJC0k2xv-full.webp"),
				"alt": "Horned Guan",
				"caption": "Horned Guan"
			},
			{
				"thumb": asset("images/pink-headed-warbler-3-qDv5NS68FdQ7onyM-thumb.webp"),
				"full": asset("images/pink-headed-warbler-3-qDv5NS68FdQ7onyM-full.webp"),
				"alt": "Pink-headed Warbler",
				"caption": "Pink-headed Warbler",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/sparkling-tailed-hummingbird-rx6NUrWTCsWDxH5N-thumb.webp"),
				"full": asset("images/sparkling-tailed-hummingbird-rx6NUrWTCsWDxH5N-full.webp"),
				"alt": "Sparkling-tailed Hummingbird",
				"caption": "Sparkling-tailed Hummingbird"
			},
			{
				"thumb": asset("images/sabes_aves_blue-crowned_chlorophonia-1-YD0w1yZbj5fb90o7-thumb.webp"),
				"full": asset("images/sabes_aves_blue-crowned_chlorophonia-1-YD0w1yZbj5fb90o7-full.webp"),
				"alt": "Blue-crowned Chlorophonia",
				"caption": "Blue-crowned Chlorophonia"
			},
			{
				"thumb": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-thumb.webp"),
				"full": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-full.webp"),
				"alt": "Blue-throated Motmot",
				"caption": "Blue-throated Motmot"
			},
			{
				"thumb": asset("images/hooded-grosbeak-Jnoa3lBHTMdjXHGh-thumb.webp"),
				"full": asset("images/hooded-grosbeak-Jnoa3lBHTMdjXHGh-full.webp"),
				"alt": "Hooded Grosbeak",
				"caption": "Hooded Grosbeak"
			},
			{
				"thumb": asset("images/wine-throated-hummingbird-1KaFhnbxIE9aAt0U-thumb.webp"),
				"full": asset("images/wine-throated-hummingbird-1KaFhnbxIE9aAt0U-full.webp"),
				"alt": "Wine-throated Hummingbird",
				"caption": "Wine-throated Hummingbird"
			},
			{
				"thumb": asset("images/rufous-sabrewing-8lgcv1ND0RJovnoi-thumb.webp"),
				"full": asset("images/rufous-sabrewing-8lgcv1ND0RJovnoi-full.webp"),
				"alt": "Rufous Sabrewing",
				"caption": "Rufous Sabrewing"
			},
			{
				"thumb": asset("images/guatemalan-tyrannulet-HFmbr5dlTSRWWVe9-thumb.webp"),
				"full": asset("images/guatemalan-tyrannulet-HFmbr5dlTSRWWVe9-full.webp"),
				"alt": "Guatemalan Tyrannulet",
				"caption": "Guatemalan Tyrannulet",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/long-tailed-manakin-tqWbPcfxlxP9AoST-thumb.webp"),
				"full": asset("images/long-tailed-manakin-tqWbPcfxlxP9AoST-full.webp"),
				"alt": "Long-tailed Manakin",
				"caption": "Long-tailed Manakin",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/blue-and-white-mockingbird-1-NCnEIapZ3vpQC2sm-thumb.webp"),
				"full": asset("images/blue-and-white-mockingbird-1-NCnEIapZ3vpQC2sm-full.webp"),
				"alt": "Blue-and-white Mockingbird",
				"caption": "Blue-and-white Mockingbird",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/black-capped-swallow-vYDUGfI4yq2m07pL-thumb.webp"),
				"full": asset("images/black-capped-swallow-vYDUGfI4yq2m07pL-full.webp"),
				"alt": "Black-capped Swallow",
				"caption": "Black-capped Swallow",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-thumb.webp"),
				"full": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-full.webp"),
				"alt": "Resplendent Quetzal",
				"caption": "Resplendent Quetzal"
			},
			{
				"thumb": asset("images/garnet-throated-hummingbird-andres-2-thumb.webp"),
				"full": asset("images/garnet-throated-hummingbird-andres-2-full.webp"),
				"alt": "Garnet-throated Hummingbird",
				"caption": "Garnet-throated Hummingbird",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/rufous-collared-robin-andres-1-thumb.webp"),
				"full": asset("images/rufous-collared-robin-andres-1-full.webp"),
				"alt": "Rufous-collared Robin",
				"caption": "Rufous-collared Robin",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/sabes_aves_rivolis_hummingbird-4K4YnfKdpJWaTbqo-thumb.webp"),
				"full": asset("images/sabes_aves_rivolis_hummingbird-4K4YnfKdpJWaTbqo-full.webp"),
				"alt": "Rivoli's Hummingbird",
				"caption": "Rivoli's Hummingbird"
			},
			{
				"thumb": asset("images/rufous-and-white-wren-andres-1-thumb.webp"),
				"full": asset("images/rufous-and-white-wren-andres-1-full.webp"),
				"alt": "Rufous-and-white Wren",
				"caption": "Rufous-and-white Wren",
				"credit": "Andrés Ornelas"
			}
		],
		"length": "4 days · Pacific slope to the volcano",
		"summary": "A focused push for the northern Central American highland endemics, from the Pacific slope up into the cloud forest of Tacaná Volcano on the Guatemalan border. The prize is the Horned Guan, reached by a long, hard hike, alongside a run of specialities found nowhere else in Mexico.",
		"draftNote": "This is a sample itinerary showing the kind of route we run. Exact days, sites and pace are tailored to your trip.",
		"headlineBirds": [
			"Horned Guan",
			"Pink-headed Warbler",
			"Unspotted Saw-whet Owl",
			"Azure-rumped Tanager",
			"Blue-and-white Mockingbird",
			"Blue-crowned Chlorophonia",
			"Blue-throated Motmot",
			"Black-capped Siskin"
		],
		"days": [
			{
				"label": "Day 1",
				"title": "Tapachula → Piedra de Huixtla → Chiquihuite",
				"body": [
					"Starting from Tapachula, we visit the Pacific-slope foothills at Piedra de Huixtla for Long-tailed Manakin, Blue-tailed Hummingbird, Rufous-and-white Wren, Gray-crowned Ground-Sparrow and White-bellied Chachalaca, then move up to the high town of Chiquihuite for the night. We will have a one hour walk to our accommodation, which will give a sense of the following day's hike intensity."
				],
				"stay": "Overnight · Chiquihuite"
			},
			{
				"label": "Day 2",
				"title": "The Horned Guan hike → Papales",
				"body": [
					"A steep climb of several hours through cloud forest to the Horned Guan site, with Wine-throated Hummingbird and Pink-headed Warbler on the same mountain.",
					"We stay at Papales, a rustic cabin above 3,000 m, with a chance of Unspotted Saw-whet Owl after dark, allowing for a calmer descent the next day."
				],
				"stay": "Overnight · Papales (rustic cabin, above 3,000 m)"
			},
			{
				"label": "Day 3",
				"title": "Back down to Chiquihuite → Unión Juárez",
				"body": [
					"A hike back down, catching more hummingbirds like Garnet-throated Hummingbird, Broad-tailed Hummingbird and Amethyst-throated Mountain-gem. A rest with afternoon birding near Chiquihuite for Blue-throated Motmot, Blue-and-white Mockingbird, Blue-crowned Chlorophonia, Hooded Grosbeak and Guatemalan Tyrannulet."
				],
				"stay": "Overnight · Unión Juárez"
			},
			{
				"label": "Day 4",
				"title": "Talquián → Tapachula",
				"body": [
					"A last morning on the humid Pacific slope near Talquián for Azure-rumped Tanager, Sparkling-tailed Hummingbird, Rufous Sabrewing, White-faced Quail-Dove and Black-capped Swallow, then down to Tapachula for the airport drop-off."
				],
				"stay": "Trip ends · Tapachula airport"
			}
		]
	},
	{
		"slug": "lowland-jungles",
		"kind": "multi-day",
		"title": "Lowland Jungles",
		"hero": asset("images/keel-billed-toucan-N3wJ3xiANHuwBTFC-card.webp"),
		"facts": [
			{
				"label": "Length",
				"value": "4 days"
			},
			{
				"label": "Focus",
				"value": "Jungle, rivers and Maya ruins"
			},
			{
				"label": "Group",
				"value": "Small, private"
			},
			{
				"label": "Languages",
				"value": "English, Spanish, Dutch"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/keel-billed-toucan-N3wJ3xiANHuwBTFC-thumb.webp"),
				"full": asset("images/keel-billed-toucan-N3wJ3xiANHuwBTFC-full.webp"),
				"alt": "Keel-billed Toucan",
				"caption": "Keel-billed Toucan"
			},
			{
				"thumb": asset("images/ornate-hawk-eagle-mP4OGNwpvehoNJQq-thumb.webp"),
				"full": asset("images/ornate-hawk-eagle-mP4OGNwpvehoNJQq-full.webp"),
				"alt": "Ornate Hawk-Eagle",
				"caption": "Ornate Hawk-Eagle",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/bonampak-murals-thumb.webp"),
				"full": asset("images/bonampak-murals-full.webp"),
				"alt": "Painted murals of a procession at Bonampak, in turquoise, ochre and red",
				"caption": "The murals at Bonampak",
				"place": true
			},
			{
				"thumb": asset("images/lovely-cotinga-kMeBqQD8MqFZoxbw-thumb.webp"),
				"full": asset("images/lovely-cotinga-kMeBqQD8MqFZoxbw-full.webp"),
				"alt": "Lovely Cotinga",
				"caption": "Lovely Cotinga"
			},
			{
				"thumb": asset("images/scarlet-macaw-VuZUDrvypQ0vU3dv-thumb.webp"),
				"full": asset("images/scarlet-macaw-VuZUDrvypQ0vU3dv-full.webp"),
				"alt": "Scarlet Macaw",
				"caption": "Scarlet Macaw",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/tropical-royal-flycatcher-1-anIw6HaxJjuJCPks-thumb.webp"),
				"full": asset("images/tropical-royal-flycatcher-1-anIw6HaxJjuJCPks-full.webp"),
				"alt": "Tropical Royal Flycatcher",
				"caption": "Tropical Royal Flycatcher",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/spizaetus-tyrannus-photo_-juan-pa-c-rez-reduced-A0xlxV8pqZf88PkK-thumb.webp"),
				"full": asset("images/spizaetus-tyrannus-photo_-juan-pa-c-rez-reduced-A0xlxV8pqZf88PkK-full.webp"),
				"alt": "Black Hawk-Eagle",
				"caption": "Black Hawk-Eagle",
				"credit": "Juan Pérez"
			},
			{
				"thumb": asset("images/bonampak-mural-detail-thumb.webp"),
				"full": asset("images/bonampak-mural-detail-full.webp"),
				"alt": "Detail of a painted figure with a jade ear ornament, Bonampak",
				"caption": "Mural detail, Bonampak",
				"place": true
			},
			{
				"thumb": asset("images/purple-crowned-fairy-andres-1-thumb.webp"),
				"full": asset("images/purple-crowned-fairy-andres-1-full.webp"),
				"alt": "Purple-crowned Fairy",
				"caption": "Purple-crowned Fairy",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/golden-hooded-tanager-andres-1-thumb.webp"),
				"full": asset("images/golden-hooded-tanager-andres-1-full.webp"),
				"alt": "Golden-hooded Tanager",
				"caption": "Golden-hooded Tanager",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/king-vulture-andres-1-thumb.webp"),
				"full": asset("images/king-vulture-andres-1-full.webp"),
				"alt": "King Vulture",
				"caption": "King Vulture",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/collared-aracari-photo_-jaime-pa-c-rez-AMq1q4LoPbF5nQvP-thumb.webp"),
				"full": asset("images/collared-aracari-photo_-jaime-pa-c-rez-AMq1q4LoPbF5nQvP-full.webp"),
				"alt": "Collared Aracari",
				"caption": "Collared Aracari",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/bonampak-mural-figures-thumb.webp"),
				"full": asset("images/bonampak-mural-figures-full.webp"),
				"alt": "Painted figures holding staffs, Bonampak murals",
				"caption": "Painted figures, Bonampak",
				"place": true
			},
			{
				"thumb": asset("images/black-headed-trogon-8fNX9TIpLIQYBb1q-thumb.webp"),
				"full": asset("images/black-headed-trogon-8fNX9TIpLIQYBb1q-full.webp"),
				"alt": "Black-headed Trogon",
				"caption": "Black-headed Trogon",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/gartered-trogon-mP432bzGwoUoL9jv-thumb.webp"),
				"full": asset("images/gartered-trogon-mP432bzGwoUoL9jv-full.webp"),
				"alt": "Gartered Trogon",
				"caption": "Gartered Trogon"
			},
			{
				"thumb": asset("images/white-necked-jacobin-AQEeDwNj9zFG7X57-thumb.webp"),
				"full": asset("images/white-necked-jacobin-AQEeDwNj9zFG7X57-full.webp"),
				"alt": "White-necked Jacobin",
				"caption": "White-necked Jacobin"
			},
			{
				"thumb": asset("images/black-cheeked-woodpecker-andres-1-thumb.webp"),
				"full": asset("images/black-cheeked-woodpecker-andres-1-full.webp"),
				"alt": "Black-cheeked Woodpecker",
				"caption": "Black-cheeked Woodpecker",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/long-billed-hermit-udoN9iLQ0FDb0kw7-thumb.webp"),
				"full": asset("images/long-billed-hermit-udoN9iLQ0FDb0kw7-full.webp"),
				"alt": "Long-billed Hermit",
				"caption": "Long-billed Hermit",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/1759259147499-YNqMPaEaERHeMOG8-thumb.webp"),
				"full": asset("images/1759259147499-YNqMPaEaERHeMOG8-full.webp"),
				"alt": "Red-capped Manakin",
				"caption": "Red-capped Manakin"
			},
			{
				"thumb": asset("images/rufous-tailed-jacamar-andres-1-thumb.webp"),
				"full": asset("images/rufous-tailed-jacamar-andres-1-full.webp"),
				"alt": "Rufous-tailed Jacamar",
				"caption": "Rufous-tailed Jacamar",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/montezuma-oropendola-andres-1-thumb.webp"),
				"full": asset("images/montezuma-oropendola-andres-1-full.webp"),
				"alt": "Montezuma Oropendola",
				"caption": "Montezuma Oropendola",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/red-legged-honeycreeper-andres-2-thumb.webp"),
				"full": asset("images/red-legged-honeycreeper-andres-2-full.webp"),
				"alt": "Red-legged Honeycreeper",
				"caption": "Red-legged Honeycreeper",
				"credit": "Andrés Ornelas"
			}
		],
		"length": "4 days · Jungle, rivers and Maya ruins",
		"summary": "A rainforest trip through the Lacandón, beginning at the Palenque ruins and working east along the Usumacinta to Bonampak and Yaxchilán, then north to the pristine forest and lake at Nahá. High diversity, easy photography, celebrated archaeology, and a run of night birds.",
		"draftNote": "This is a sample itinerary showing the kind of route we run. Exact days, sites and pace are tailored to your trip.",
		"headlineBirds": [
			"Keel-billed Toucan",
			"Lovely Cotinga",
			"Scarlet Macaw",
			"Tody Motmot",
			"Tawny-collared Nightjar",
			"Ornate Hawk-Eagle",
			"Red-capped Manakin",
			"Slaty-tailed Trogon",
			"Rufous-tailed Jacamar",
			"Spectacled Owl"
		],
		"days": [
			{
				"label": "Day 1",
				"title": "Palenque",
				"body": [
					"A full day birding the rainforest around the Palenque ruins for Keel-billed Toucan, Slaty-tailed Trogon, Red-capped Manakin, Tody Motmot, Rufous-tailed Jacamar, Montezuma's Oropendola and forest raptors, with the option to visit the archaeological site itself. In the afternoon we continue east to Bonampak, ready for the next morning."
				],
				"stay": "Overnight · Bonampak / Lacanjá"
			},
			{
				"label": "Day 2",
				"title": "Bonampak → Yaxchilán",
				"body": [
					"A full morning birding Bonampak in the Montes Azules reserve for shrike-tanagers, manakins, cotingas and hawk-eagles, with a visit to the ruins and their extraordinarily well-preserved murals. We then continue to the Usumacinta and overnight at Frontera Corozal, ready for Yaxchilán."
				],
				"stay": "Overnight · Frontera Corozal"
			},
			{
				"label": "Day 3",
				"title": "Yaxchilán → Nahá",
				"body": [
					"A boat ride up the Usumacinta to Yaxchilán, where a lookout tower brings you remarkably close to tropical raptors and canopy birds in intact riverine forest. In the afternoon we make the long drive north to Nahá. The evening's treat is the Tawny-collared Nightjar, a surprising disjunct population found only here, with a chance too at Black-and-white Owl, Spectacled Owl, Crested Owl and Middle American Screech-Owl."
				],
				"stay": "Overnight · Nahá"
			},
			{
				"label": "Day 4",
				"title": "Nahá",
				"body": [
					"A final morning at Nahá, one of the most productive sites in Chiapas, with a chance at Lovely Cotinga alongside guans, manakins, wood-quail, multiple hawk-eagles and a wide range of hummingbirds, before the trip ends."
				],
				"stay": "Trip ends"
			}
		]
	},
	{
		"slug": "full-endemics",
		"kind": "multi-day",
		"title": "Full Endemics",
		"hero": asset("images/rose-bellied-bunting-m2Wa32VjWETn9NkA-card.webp"),
		"facts": [
			{
				"label": "Length",
				"value": "9–10 days"
			},
			{
				"label": "Focus",
				"value": "The complete sweep, highlands to volcano"
			},
			{
				"label": "Group",
				"value": "Small, private"
			},
			{
				"label": "Languages",
				"value": "English, Spanish, Dutch"
			}
		],
		"gallery": [
			{
				"thumb": asset("images/pink-headed-warbler-1-aLtT3eAXkiqtjRWh-thumb.webp"),
				"full": asset("images/pink-headed-warbler-1-aLtT3eAXkiqtjRWh-full.webp"),
				"alt": "Pink-headed Warbler",
				"caption": "Pink-headed Warbler",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/mountain-trogon-M4lDamBkHGnFnPex-thumb.webp"),
				"full": asset("images/mountain-trogon-M4lDamBkHGnFnPex-full.webp"),
				"alt": "Mountain Trogon",
				"caption": "Mountain Trogon",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/red-faced-warbler-sergio-thumb.webp"),
				"full": asset("images/red-faced-warbler-sergio-full.webp"),
				"alt": "Red-faced Warbler",
				"caption": "Red-faced Warbler",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/rivolis-hummingbird-sergio-thumb.webp"),
				"full": asset("images/rivolis-hummingbird-sergio-full.webp"),
				"alt": "Rivoli's Hummingbird",
				"caption": "Rivoli's Hummingbird",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/golden-cheeked-warbler-sergio-thumb.webp"),
				"full": asset("images/golden-cheeked-warbler-sergio-full.webp"),
				"alt": "Golden-cheeked Warbler",
				"caption": "Golden-cheeked Warbler",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/green-throated-mountain-gem-2-AfkqjWFIZA8j6CIi-thumb.webp"),
				"full": asset("images/green-throated-mountain-gem-2-AfkqjWFIZA8j6CIi-full.webp"),
				"alt": "Green-throated Mountaingem",
				"caption": "Green-throated Mountaingem",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/flame-colored-tanager-sergio-thumb.webp"),
				"full": asset("images/flame-colored-tanager-sergio-full.webp"),
				"alt": "Flame-colored Tanager",
				"caption": "Flame-colored Tanager",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/white-tailed-kite-2-Rpm2S7mudryHaM0P-thumb.webp"),
				"full": asset("images/white-tailed-kite-2-Rpm2S7mudryHaM0P-full.webp"),
				"alt": "White-tailed Kite",
				"caption": "White-tailed Kite",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/agami-heron-CwzZQHYqe6AfiDTq-thumb.webp"),
				"full": asset("images/agami-heron-CwzZQHYqe6AfiDTq-full.webp"),
				"alt": "Agami Heron",
				"caption": "Agami Heron"
			},
			{
				"thumb": asset("images/azure-hooded-jay-w6Bqp2psIEeDOfzQ-thumb.webp"),
				"full": asset("images/azure-hooded-jay-w6Bqp2psIEeDOfzQ-full.webp"),
				"alt": "Azure-hooded Jay",
				"caption": "Azure-hooded Jay",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/crested-guan-CKPoAxdUhmbgjmxZ-thumb.webp"),
				"full": asset("images/crested-guan-CKPoAxdUhmbgjmxZ-full.webp"),
				"alt": "Crested Guan",
				"caption": "Crested Guan",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/black-collared-hawk-oFYKYtW5m1pBiNws-thumb.webp"),
				"full": asset("images/black-collared-hawk-oFYKYtW5m1pBiNws-full.webp"),
				"alt": "Black-collared Hawk",
				"caption": "Black-collared Hawk"
			},
			{
				"thumb": asset("images/screech-owl-dOq8VPoBxgFQDKM9-thumb.webp"),
				"full": asset("images/screech-owl-dOq8VPoBxgFQDKM9-full.webp"),
				"alt": "Bearded Screech-Owl",
				"caption": "Bearded Screech-Owl",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/collared-aracari-2-LXlUuKMlNxIaN8DU-thumb.webp"),
				"full": asset("images/collared-aracari-2-LXlUuKMlNxIaN8DU-full.webp"),
				"alt": "Collared Aracari",
				"caption": "Collared Aracari",
				"credit": "Jaime Pérez"
			},
			{
				"thumb": asset("images/lesson-s-motmot-uLlfoaLMwwDd96FJ-thumb.webp"),
				"full": asset("images/lesson-s-motmot-uLlfoaLMwwDd96FJ-full.webp"),
				"alt": "Lesson's Motmot",
				"caption": "Lesson's Motmot",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/stub-tailed-spadebill-pyQ7sCdb07PFlsDi-thumb.webp"),
				"full": asset("images/stub-tailed-spadebill-pyQ7sCdb07PFlsDi-full.webp"),
				"alt": "Stub-tailed Spadebill",
				"caption": "Stub-tailed Spadebill",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/tropical-royal-flycatcher-2-MBjoqrsHyfL3xJAi-thumb.webp"),
				"full": asset("images/tropical-royal-flycatcher-2-MBjoqrsHyfL3xJAi-full.webp"),
				"alt": "Royal Flycatcher",
				"caption": "Royal Flycatcher",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/navas-wren-sergio-2-thumb.webp"),
				"full": asset("images/navas-wren-sergio-2-full.webp"),
				"alt": "Nava's Wren",
				"caption": "Nava's Wren",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/rose-bellied-bunting-sergio-thumb.webp"),
				"full": asset("images/rose-bellied-bunting-sergio-full.webp"),
				"alt": "Rose-bellied Bunting",
				"caption": "Rose-bellied Bunting",
				"credit": "Sergio Gómez Villaverde"
			},
			{
				"thumb": asset("images/slender-sheartail-andres-1-thumb.webp"),
				"full": asset("images/slender-sheartail-andres-1-full.webp"),
				"alt": "Slender Sheartail",
				"caption": "Slender Sheartail",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/garnet-throated-hummingbird-andres-1-thumb.webp"),
				"full": asset("images/garnet-throated-hummingbird-andres-1-full.webp"),
				"alt": "Garnet-throated Hummingbird",
				"caption": "Garnet-throated Hummingbird",
				"credit": "Andrés Ornelas"
			},
			{
				"thumb": asset("images/horned-guan-mv02ExGWQJC0k2xv-thumb.webp"),
				"full": asset("images/horned-guan-mv02ExGWQJC0k2xv-full.webp"),
				"alt": "Horned Guan",
				"caption": "Horned Guan"
			},
			{
				"thumb": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-thumb.webp"),
				"full": asset("images/resplendent-quetzal-mnlW0616OoTEDEj3-full.webp"),
				"alt": "Resplendent Quetzal",
				"caption": "Resplendent Quetzal"
			},
			{
				"thumb": asset("images/wine-throated-hummingbird-1KaFhnbxIE9aAt0U-thumb.webp"),
				"full": asset("images/wine-throated-hummingbird-1KaFhnbxIE9aAt0U-full.webp"),
				"alt": "Wine-throated Hummingbird",
				"caption": "Wine-throated Hummingbird"
			},
			{
				"thumb": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-thumb.webp"),
				"full": asset("images/sabes_aves_blue-throated_motmot-NFfUHZuU255VnhZE-full.webp"),
				"alt": "Blue-throated Motmot",
				"caption": "Blue-throated Motmot"
			},
			{
				"thumb": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-thumb.webp"),
				"full": asset("images/unicolored-jay-s7sJYdXMbsQy4iJO-full.webp"),
				"alt": "Unicolored Jay",
				"caption": "Unicolored Jay"
			}
		],
		"length": "9–10 days · The complete sweep, highlands to volcano",
		"summary": "Our most complete trip, and the one for a serious endemic list. A full sweep from the highland cloud forest around San Cristóbal, through the lowland forest of El Ocote and the Pacific dry forest and coast, and up into the high cloud forest of Tacaná on the Guatemalan border for the region's hardest and most coveted bird, the Horned Guan. High-elevation, occasionally strenuous, and exceptional.",
		"draftNote": "",
		"headlineBirds": [
			"Rose-bellied Bunting",
			"Pink-headed Warbler",
			"Nava's Wren",
			"Belted Flycatcher",
			"Blue-and-white Mockingbird",
			"Horned Guan",
			"Agami Heron",
			"Azure-hooded Jay"
		],
		"days": [
			{
				"label": "Day 1",
				"title": "San Cristóbal de las Casas",
				"body": [
					"Birding the pine-oak and cloud forest around San Cristóbal for the highland specialities: Pink-headed Warbler, Garnet-throated Hummingbird, Rufous-browed Wren, Black-throated Jay, Black-capped Swallow, Blue-throated Motmot, Unicolored Jay. Evening drive to Comitán (2 hrs)."
				],
				"stay": "Overnight · Comitán"
			},
			{
				"label": "Day 2",
				"title": "Lagunas de Montebello National Park",
				"body": [
					"A 1 hr drive from Comitán into one of the region's finest cloud-forest sites, with chances for Highland Guan, Resplendent Quetzal, Azure-hooded Jay, Black-throated Jay, Yellow-throated Nightingale-Thrush, and a wide range of cloud-forest species."
				],
				"stay": "Overnight · Comitán"
			},
			{
				"label": "Day 3",
				"title": "Tenam Puente & Comitán surroundings",
				"body": [
					"The archaeological site and nearby habitat (40 min drive) for Blue-and-white Mockingbird, Belted Flycatcher, White-eared Ground-Sparrow, Slender Sheartail and Lesser Roadrunner. Afternoon drive back to San Cristóbal (2 hrs)."
				],
				"stay": "Overnight · San Cristóbal"
			},
			{
				"label": "Day 4",
				"title": "El Ocote",
				"body": [
					"A 2 hr drive to the El Ocote region for a full day across multiple sites. At Armando Zebadúa: Nava's Wren (microendemic), Keel-billed Toucan, Collared Aracari, Green Shrike-Vireo, Smoky-brown Woodpecker, Black-faced Grosbeak, Crested Guan and other tropical lowland birds. Laguna Bélgica and the buffer zone add further lowland species."
				],
				"stay": "Overnight · Ocozocoautla"
			},
			{
				"label": "Day 5",
				"title": "La Sepultura → Pacific slope",
				"body": [
					"A short ~1 hr drive to La Sepultura for Rose-bellied Bunting, Orange-breasted Bunting, Great Swallow-tailed Swift, Cinnamon-tailed Sparrow and Citreoline Trogon. Then ~3 hrs to Mapastepec, with a birding stop en route for Giant Wren, Rufous-backed Wren, Salvadoran Flycatcher and Spot-breasted Oriole."
				],
				"stay": "Overnight · Mapastepec"
			},
			{
				"label": "Day 6",
				"title": "El Castaño",
				"body": [
					"A ~1 hr drive to the mangroves and wetlands of El Castaño, chiefly for Agami Heron, American Pygmy Kingfisher, Black-collared Hawk and other mangrove birds, with more lowland tropical species possible such as White-whiskered Puffbird and Gartered Trogon. Long transfer to Chiquihuite afterwards (~4 hrs)."
				],
				"stay": "Overnight · Chiquihuite"
			},
			{
				"label": "Day 7",
				"title": "Chiquihuite town",
				"body": [
					"Morning birding the surrounds of Chiquihuite, a high-elevation town at mid-level on Tacaná Volcano. Species include Black Thrush, Hooded Grosbeak, Green-throated Mountain-gem, Guatemalan Tyrannulet, Blue-crowned Chlorophonia, Blue-throated Motmot, Buffy-crowned Wood-Partridge and Black-capped Swallow. Possible owling at night for Fulvous Owl and Unspotted Saw-whet Owl. This portion is high-elevation birding: temperatures are lower, the area is rural with patchy internet, conditions variable and lodgings basic, but the rewards can be exceptional."
				],
				"stay": "Overnight · Chiquihuite"
			},
			{
				"label": "Day 8",
				"title": "Tacaná Volcano hike",
				"body": [
					"A challenging morning of hiking in search of the Horned Guan, Black-capped Siskin, Buffy-crowned Wood-Partridge, Wine-throated Hummingbird and Pink-headed Warbler. This is a strenuous hike, around 3 hours of fairly steep uphill to the primary Horned Guan site, with an optional further hour's climb for Black-capped Siskin and Broad-tailed Hummingbird, followed by the descent. More owling if energy permits."
				],
				"stay": "Overnight · Chiquihuite"
			},
			{
				"label": "Day 9",
				"title": "Unión Juárez",
				"body": [
					"An easier morning birding our way downslope for Azure-rumped Tanager, Blue-tailed Hummingbird, Sparkling-tailed Hummingbird, White-faced Quail-Dove, Middle American Leaftosser and Ruddy Foliage-gleaner, before driving to Tapachula airport where the trip ends, or on to Tuxtla for an optional final morning at Sumidero."
				],
				"stay": "Overnight · Optional: Tuxtla"
			},
			{
				"label": "Day 10",
				"title": "Sumidero Canyon (optional)",
				"body": [
					"A final morning birding the dramatic Sumidero Canyon, with chances for Blue Seedeater, Slender Sheartail, Belted Flycatcher, Bar-winged Oriole and dry-deciduous specialists, before the trip ends."
				],
				"stay": "Trip ends"
			}
		]
	}
];

export function getTourDetail(slug: string): TourDetail | undefined {
	return tourDetails.find((t) => t.slug === slug);
}
