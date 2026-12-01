/**
 * The six birding regions of Chiapas, as a visitor would think of them.
 *
 * One colour per region, used everywhere a site appears on a map: the bird
 * library, the trip planner and the route maps on multi-day trips. They
 * replace six near-identical habitat greens that nobody could tell apart, and
 * names like "Pacific slope" that meant nothing to someone new to Chiapas.
 *
 * Each region gets the snapshot a newcomer needs to choose: how high it is,
 * what it looks like in a line, and three birds people come for.
 */
import { imageUrl } from '$lib/ledger';

export interface Region {
	id: string;
	name: string;
	elevation: string;
	line: string;
	birds: string[];
	color: string;
	sites: string[];
	photo: string;
}

export const REGIONS: Region[] = [
	{
		id: 'highlands',
		name: 'Highland forests',
		elevation: '1,500–2,500 m',
		line: 'Pine-oak and cloud forest around San Cristóbal, Comitán and the Montebello lakes.',
		birds: ['Pink-headed Warbler', 'Resplendent Quetzal', 'Black-throated Jay'],
		color: '#4a6884',
		sites: ['sancris', 'comitan', 'montebello', 'tapalapa'],
		photo: imageUrl('cloud-forest-birding-montetik-viewpoint-profile-m6L2jlGWKxSEPljw.jpg', 'thumb')
	},
	{
		id: 'rainforest',
		name: 'Rainforest and Maya ruins',
		elevation: '100–900 m',
		line: 'Lowland jungle at Palenque, Bonampak, Yaxchilán, Nahá and El Ocote.',
		birds: ['Keel-billed Toucan', 'Scarlet Macaw', 'Lovely Cotinga'],
		color: '#2f7d5b',
		sites: ['palenque', 'bonampak', 'yaxchilan', 'naha', 'ocote'],
		photo: imageUrl('palenq-Yle4qa7Q10t5Q9gk.jpg', 'thumb')
	},
	{
		id: 'canyon',
		name: 'Sumidero Canyon',
		elevation: 'around 1,000 m',
		line: 'Dry forest along the rim of the canyon, half an hour from Tuxtla.',
		birds: ['Belted Flycatcher', 'Slender Sheartail', 'Red-breasted Chat'],
		color: '#c4902a',
		sites: ['sumidero'],
		photo: imageUrl('sabes_aves_canon_del_sumidero-mePJl0M91pTLG4Ja.jpg', 'thumb')
	},
	{
		id: 'pacific',
		name: 'Pacific foothills',
		elevation: '300–1,200 m',
		line: 'Dry forest on the mountains that drop to the Pacific coast.',
		birds: ['Rose-bellied Bunting', 'Orange-breasted Bunting', 'Long-tailed Manakin'],
		color: '#b5532d',
		sites: ['sepultura', 'piedra'],
		photo: imageUrl('rose-bellied-bunting-m2Wa32VjWETn9NkA.png', 'thumb')
	},
	{
		id: 'volcano',
		name: 'Tacaná Volcano',
		elevation: '1,100–4,060 m',
		line: 'Cloud forest and coffee farms on the slopes of Tacaná, on the Guatemalan border.',
		birds: ['Horned Guan', 'Azure-rumped Tanager', 'Blue-crowned Chlorophonia'],
		color: '#6b4f8a',
		sites: ['chiquihuite', 'tacana', 'union'],
		photo: imageUrl('tacana-photo-YbNB1ybokJuXrOor.jpg', 'thumb')
	},
	{
		id: 'coast',
		name: 'Coast and wetlands',
		elevation: 'sea level',
		line: 'Mangroves and lagoons on the Pacific, and the marshes of the northern lowlands.',
		birds: ['Agami Heron', 'Jabiru', 'Giant Wren'],
		color: '#2b8fa8',
		sites: ['tonala', 'castano', 'catazaja'],
		photo: imageUrl('catazaja-lakes-Awv4ne3GZ1fqoKl7.jpg', 'thumb')
	}
];

const BY_SITE = new Map(REGIONS.flatMap((r) => r.sites.map((s) => [s, r] as const)));

export function regionOf(siteId: string): Region | undefined {
	return BY_SITE.get(siteId);
}

/**
 * Each map site's share of Chiapas: every point belongs to its nearest site
 * (a Voronoi diagram), and the cells take their region's colour. Adjacent
 * cells of one region read as one area, so the state is coloured by region
 * without anyone having to draw borders by hand. Same coordinates as the map
 * (viewBox 0 0 760 660). Computed once, it is 18 small polygons.
 */
export function regionCells(points: { id: string; x: number; y: number }[]): { id: string; d: string }[] {
	type P = [number, number];
	const clip = (poly: P[], n: P, c: number): P[] => {
		// Keep the side where n·p <= c (closer to the cell's own site).
		const out: P[] = [];
		for (let i = 0; i < poly.length; i++) {
			const p = poly[i];
			const q = poly[(i + 1) % poly.length];
			const fp = n[0] * p[0] + n[1] * p[1] - c;
			const fq = n[0] * q[0] + n[1] * q[1] - c;
			if (fp <= 0) out.push(p);
			if (fp * fq < 0) {
				const t = fp / (fp - fq);
				out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
			}
		}
		return out;
	};
	return points.map((s) => {
		let poly: P[] = [
			[0, 0],
			[760, 0],
			[760, 660],
			[0, 660]
		];
		for (const o of points) {
			if (o.id === s.id) continue;
			const n: P = [o.x - s.x, o.y - s.y];
			const mid: P = [(s.x + o.x) / 2, (s.y + o.y) / 2];
			poly = clip(poly, n, n[0] * mid[0] + n[1] * mid[1]);
		}
		return { id: s.id, d: 'M' + poly.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L') + ' Z' };
	});
}

/** The cells joined into one shape per region, so no lines show inside a region. */
export function regionShapes(points: { id: string; x: number; y: number }[]): { region: Region; d: string }[] {
	const cells = regionCells(points);
	return REGIONS.map((region) => ({
		region,
		d: cells
			.filter((c) => region.sites.includes(c.id))
			.map((c) => c.d)
			.join(' ')
	})).filter((s) => s.d);
}
