import { imageUrl } from '$lib/ledger';

// Both listing cards use a 4:3-ish crop.
const dayImg = (file: string) => imageUrl(file, 'card');
const tripImg = (file: string) => imageUrl(file, 'card');

export interface DayTour {
	slug: string;
	name: string;
	/** Habitat / elevation line above the name. */
	habitat: string;
	/** Short italic tagline under the name. */
	tagline: string;
	blurb: string;
	/** Target species, shown as a middot-separated run. */
	birds: string[];
	/** Group total for 1–2 people. USD comes from pricing.ts. */
	priceMxn: number;
	party: string;
	/** Caveat shown under the card, e.g. entrance fees or closure days. */
	note?: string;
	image: string;
}

export interface MultiDayTrip {
	slug: string;
	name: string;
	/** Theme line above the name. */
	theme: string;
	summary: string;
	birds: string[];
	days: string;
	image: string;
	/** One line on what else the route shows you, besides birds. */
	beyond: string;
	/** Map sites in the order the itinerary visits them (ids from sites.ts), for the route map. */
	stops: string[];
	/**
	 * Group total for 1–2 people, as on the day tours. Left unset on purpose:
	 * Ben is keeping route prices off the site until he has sorted them
	 * (27 Nov 2026). Unset shows no price at all on the card.
	 */
	priceMxn?: number;
	/** True when the live card offers a downloadable sample itinerary. */
	sampleItinerary?: boolean;
}

export const dayTours: DayTour[] = [
	{
		slug: 'san-cristobal',
		name: 'San Cristóbal de las Casas',
		habitat: 'Pine-oak & cloud forest · 2,200 m',
		tagline: 'Highland endemics',
		blurb:
			'The endangered Pink-headed Warbler on its home ground, alongside highland hummingbirds, jays and owls in the forests around the town.',
		birds: [
			'Pink-headed Warbler',
			'Blue-throated Motmot',
			'Wine-throated Hummingbird',
			'Black-throated Jay',
			'Garnet-throated Hummingbird',
			'Black-capped Swallow'
		],
		priceMxn: 4300,
		party: '1–2 people',
		image: dayImg('sabes_aves_pink-headed_warbler-A0xjy2JlD8TLpRLX.jpg')
	},
	{
		slug: 'palenque',
		name: 'Palenque',
		habitat: 'Tropical rainforest · Maya ruins',
		tagline: 'Lowland jungle',
		blurb:
			'Sunrise on the road to the ruins for toucans, trogons and oropendolas, then shady forest trails, soaring raptors, and a finish at the hummingbird feeders.',
		birds: [
			'Keel-billed Toucan',
			'Red-capped Manakin',
			'Scarlet Macaw',
			'King Vulture',
			'Violet Sabrewing',
			'Black-cheeked Woodpecker'
		],
		priceMxn: 5800,
		party: '1–2 people',
		image: dayImg('palenq-Yle4qa7Q10t5Q9gk.jpg')
	},
	{
		slug: 'sumidero-canyon',
		name: 'Sumidero Canyon',
		habitat: 'Deciduous forest · 1,000 m above the river',
		tagline: 'Birding above the canyon',
		blurb:
			'A full morning at the canyon viewpoints in dry deciduous forest, with a strong cast of localised specialities and impressive views over the Grijalva River.',
		birds: [
			'Flammulated Flycatcher',
			'Red-breasted Chat',
			'Slender Sheartail',
			'Blue Seedeater',
			'Bar-winged Oriole'
		],
		priceMxn: 5800,
		party: '1–2 people',
		note: 'Not available on Tuesdays',
		image: dayImg('sabes_aves_canon_del_sumidero-mePJl0M91pTLG4Ja.JPG')
	},
	{
		slug: 'comitan',
		name: 'Comitán',
		habitat: 'Pine-oak, dry forest & wetland',
		tagline: 'Mayan temples & wetlands',
		blurb:
			'An off-the-beaten-track day: Maya ruins at the pine-oak/dry-forest transition, ancient cypresses at Tzimol, and the Comitán wetlands to finish.',
		birds: [
			'Belted Flycatcher',
			'Slender Sheartail',
			'Lesser Roadrunner',
			'Blue-and-white Mockingbird',
			'White-faced Ground Sparrow'
		],
		priceMxn: 6200,
		party: '1–2 people',
		image: dayImg('tenam-puente-m6Ljg0VxNXhzeewd.jpg')
	},
	{
		slug: 'montebello-lakes',
		name: 'Montebello Lakes',
		habitat: 'Pine-oak & cloud forest · lakes',
		tagline: 'Highland forest & quetzals',
		blurb:
			'First light on the Camino de Cinco Lagos for Resplendent Quetzal, then the lake at El Pojoj, lunch over the water, and either the Chinkultic pyramids or the wetlands to finish.',
		birds: [
			'Resplendent Quetzal',
			'Azure-hooded Jay',
			'Northern Emerald-Toucanet',
			'Black-throated Jay',
			'Green-throated Mountain-gem',
			'Barred Parakeet'
		],
		priceMxn: 7000,
		party: '1–2 people',
		note: 'Entrances and transport from Comitán included',
		image: dayImg('resplendent-quetzal-mnlW0616OoTEDEj3.jpg')
	},
	{
		slug: 'la-sepultura',
		name: 'La Sepultura',
		habitat: 'Sierra Madre · dry to humid forest',
		tagline: 'Pacific-slope specialities',
		blurb:
			'The Sierra Madre slopes on the Pacific side, ranging from dry lowland forest up into humid foothills, and the surest ground for the flagship Rose-bellied Bunting alongside a run of west-Mexican specialities.',
		birds: [
			'Rose-bellied Bunting',
			'Orange-breasted Bunting',
			'Long-tailed Manakin',
			'Citreoline Trogon',
			'Green-fronted Hummingbird',
			'Cinnamon-tailed Sparrow',
			'Great Swallow-tailed Swift'
		],
		priceMxn: 7500,
		party: '1–2 people',
		note: 'Transport and entrances included',
		image: dayImg('5a00c77407956732f80e74b002410be9-mk3qQ8RrkvuyPp7o.jpg')
	}
];

export const multiDayTrips: MultiDayTrip[] = [
	{
		slug: 'chiapas-highlights',
		stops: ['sancris', 'montebello', 'sumidero', 'ocote', 'sepultura'],
		beyond: "San Cristóbal's old town, the Montebello lakes on the Guatemalan border, and the view down into Sumidero Canyon.",
		name: 'Chiapas Highlights',
		theme: 'A taste of everything',
		summary:
			'A short trip that touches on multiple habitats: the highland endemics around San Cristóbal, the cloud forest and border lakes of Montebello, the dry-forest specialities of Sumi…',
		birds: [
			'Belted Flycatcher',
			'Resplendent Quetzal',
			'Rose-bellied Bunting',
			'Slender Sheartail',
			'Cinnamon-tailed Sparrow',
			'Highland Guan'
		],
		days: '3-4 days',
		sampleItinerary: true,
		image: tripImg('belted-flycatcher-great-photo-iZzV6wprekrFaMzq.jpg')
	},
	{
		slug: 'volcano-endemics',
		stops: ['piedra', 'chiquihuite', 'tacana', 'union'],
		beyond: "Coffee country around Unión Juárez, and a night in a mountain cabin above 3,000 m on Tacaná.",
		name: 'Volcano Endemics',
		theme: 'Highlands to the Tacaná foothills',
		summary:
			'A focused push for the northern Central American highland endemics, from the Pacific slope up into the cloud forest of Tacaná Volcano on the Guatemala…',
		birds: [
			'Horned Guan',
			'Pink-headed Warbler',
			'Unspotted Saw-whet Owl',
			'Azure-rumped Tanager',
			'Blue-crowned Chlorophonia',
			'Blue-throated Motmot'
		],
		days: '4 days',
		sampleItinerary: true,
		image: tripImg('horned-guan-mv02ExGWQJC0k2xv.jpg')
	},
	{
		slug: 'lowland-jungles',
		stops: ['palenque', 'bonampak', 'yaxchilan', 'naha'],
		beyond: "The ruins of Palenque, the painted murals at Bonampak, and Yaxchilán by boat on the Usumacinta.",
		name: 'Lowland Jungles',
		theme: 'Jungle, ruins and rivers',
		summary:
			'A jungle trip from the highlands into the Lacandón: the rainforest around the Palenque ruins, the murals of Bonampak, and the riverside…',
		birds: [
			'Lovely Cotinga',
			'Scarlet Macaw',
			'Great Curassow',
			'Tody Motmot',
			'Keel-billed Toucan',
			'Ornate Hawk-Eagle'
		],
		days: '4 days',
		sampleItinerary: true,
		image: tripImg('keel-billed-toucan-N3wJ3xiANHuwBTFC.jpg')
	},
	{
		slug: 'full-endemics',
		stops: ['sancris', 'montebello', 'comitan', 'ocote', 'sepultura', 'castano', 'chiquihuite', 'tacana', 'union'],
		beyond: "San Cristóbal, the Maya site at Tenam Puente, the Montebello lakes and the slopes of Tacaná.",
		name: 'Full Endemics',
		theme: 'A wide sweep of Chiapas endemics',
		summary:
			"A full journey through the state's habitats, from highland cloud forest to Pacific dry forest and coastal ma…",
		birds: [
			'Belted Flycatcher',
			'Horned Guan',
			'Unicolored Jay',
			'Blue-crowned Chlorophonia',
			'Slender Sheartail',
			'Azure-rumped Tanager'
		],
		days: '9-10 days',
		image: tripImg('rose-bellied-bunting-m2Wa32VjWETn9NkA.png')
	}
];

export function getDayTour(slug: string): DayTour | undefined {
	return dayTours.find((t) => t.slug === slug);
}

export function getMultiDayTrip(slug: string): MultiDayTrip | undefined {
	return multiDayTrips.find((t) => t.slug === slug);
}
