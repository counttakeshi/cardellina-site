/**
 * Tours being prepared, kept out of the live site.
 *
 * These are not in `tourDetails`, so nothing lists them, links to them, puts
 * them in the sitemap or prerenders them. The tour page falls back to this list
 * on the local dev server only (`npm run dev`), so a draft can be built and
 * looked at in place. To publish one, move its object into `tourDetails.ts` and
 * add a card for it in `trips.ts`.
 */
import { asset } from '$lib/ledger';
import type { MultiDayDetail } from './tourDetails';

export const draftTours: MultiDayDetail[] = [
	{
		/*
		 * The fixed-departure group tour for 2027-28: everything included, up to
		 * ten guests, booked months ahead. Departure dates, the price, the route
		 * and the Oaxaca days all still need Ben and Valente. Everything marked
		 * TBC below is a placeholder to replace, not a plan.
		 */
		slug: 'oaxaca-chiapas',
		kind: 'multi-day',
		title: 'Oaxaca and Chiapas',
		hero: asset('images/tacana-photo-YbNB1ybokJuXrOor-full.webp'),
		facts: [
			{ label: 'Length', value: 'TBC days' },
			{ label: 'Group', value: 'Up to 10 guests' },
			{ label: 'Included', value: 'Guiding, transport, rooms, meals, entrances' },
			{ label: 'Languages', value: 'English, Spanish, Dutch' }
		],
		gallery: [],
		length: 'TBC days · Small group, fixed dates',
		summary:
			'A small-group tour across the two richest birding states in southern Mexico, with everything included. TBC: one or two lines on the route.',
		draftNote: 'Fixed departures for up to ten guests. Dates and prices below.',
		headlineBirds: ['TBC'],
		fromPriceMxn: undefined,
		groupDepartures: [
			{
				start: '2028-02-01',
				end: '2028-02-12',
				priceMxn: 0,
				seats: 10,
				seatsLeft: 10,
				status: 'open'
			}
		],
		days: [
			{ label: 'Day 1', title: 'TBC: arrive in Oaxaca', body: ['TBC'], stay: 'Overnight · TBC' },
			{ label: 'Day 2', title: 'TBC', body: ['TBC'], stay: 'Overnight · TBC' },
			{ label: 'Day 3', title: 'TBC', body: ['TBC'], stay: 'Trip ends · TBC' }
		]
	}
];
