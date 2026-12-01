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
			'At 2,200 m and surrounded by pine-oak and cloud forest, San Cristóbal de las Casas is the ideal place to look for the endangered Pink-headed Warbler.',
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
			'A visit to Palenque National Park, a lowland tropical habitat with Keel-billed Toucans and Scarlet Macaws alongside the most important Mayan ruins in Mexico.',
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
			'A full morning in the deciduous dry forests overlooking the 1,000 m high canyon walls, hosting local specialities and some bamboo thicket rarities.',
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
			"An off-the-beaten-track day in one of Chiapas's most underrated regions, searching for such rarities as the Slender Sheartail hummingbird and Belted Flycatcher, alongside barely visited Mayan ruins at Tenam Puente.",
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
			'The best opportunity in Mexico to see the Resplendent Quetzal, as well as a multitude of cloud forest specialists such as the Azure-hooded Jay and Green-throated Mountain-gem, plus tasty local cuisine and crystal-clear, 200 m deep lakes.',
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
			'A visit to the beginnings of the Sierra Madre, which hosts the incredible micro-endemic Rose-bellied Bunting, Cinnamon-tailed Sparrow, and other West Mexican endemics, with a scenic trip through beautiful peaks, valleys, and rivers.',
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
