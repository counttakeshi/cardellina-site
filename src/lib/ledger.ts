/**
 * Typed access to the photo/location ledger (src/lib/data/ledger.json).
 *
 * Everything that needs an image URL, a photo credit, or the species list for a
 * site or tour should go through here rather than reaching into the JSON. That
 * keeps the data shape in one place — and, importantly, keeps every image URL
 * behind `imageUrl()`, so moving off the Zyro CDN is a one-line change.
 */
import { base } from '$app/paths';
import ledger from './data/ledger.json';

/**
 * Image variants generated at import time and committed to static/images.
 * Zyro resized on the fly; GitHub Pages only serves files, so the sizes the site
 * uses are baked once and picked here.
 *
 *   full  — max 1600px wide, for heroes and the lightbox
 *   md    — max 800px wide, for cards and strips
 *   card  — 800x600 crop, for 4:3 gallery tiles
 *   sq    — 600x600 crop, for square gallery tiles
 *   thumb — 420x420 crop, for anything rendered at 210 CSS pixels. Two device
 *           pixels per CSS pixel is what a phone wants; the 600px sq crop this
 *           replaced was carrying roughly twice the bytes for no visible gain.
 */
export type ImageVariant = 'full' | 'md' | 'card' | 'sq' | 'thumb' | 'portrait';

export interface LedgerLocation {
	name: string;
	habitat: string;
	/** Elevation in metres. */
	elev: number;
	blurb: string;
	key_species: string[];
	must_show: string[];
}

export interface LedgerPhoto {
	name: string;
	/** Photo quality only — NOT an instruction to use it. */
	star: boolean;
	/** Photographer for the entry. Empty string means no credit required. */
	credit: string;
	/**
	 * Per-file photographers, index-matched to `files`, for the entries where one
	 * species has pictures by more than one person. Absent means `credit` covers
	 * every file. Without this a second photographer's work either takes the
	 * first photographer's name or gives them ours — both are misattribution.
	 */
	credits?: string[];
	/** First file is the primary image; the rest are alternates. */
	files: string[];
	used_on: string[];
	note: string;
}

export interface LedgerTour {
	name: string;
	slug: string;
	days: number;
	sites: string[];
	must_show: string[];
}

const locations = ledger.locations as Record<string, LedgerLocation>;
const photos = ledger.photos as Record<string, LedgerPhoto>;
const tours = ledger.tours as Record<string, LedgerTour>;

/**
 * Species lists use display names ("Bearded Screech-Owl") while photos are keyed
 * by slug ("bearded-screech-owl"), so lookups have to bridge the two.
 */
export function slugifySpecies(name: string): string {
	return name
		.toLowerCase()
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/['’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/**
 * Cases where slugifying the display name does not produce the photo key, either
 * because the ledger spells the bird differently in the two places or because the
 * photo is filed under an older/alternative name. Verified against the ledger by
 * audit rather than assumed.
 */
const PHOTO_ALIASES: Record<string, string> = {
	// Ledger writes "Mountaingem" in species lists but "mountain-gem" as the key.
	'green-throated-mountaingem': 'green-throated-mountain-gem',
	'amethyst-throated-mountaingem': 'amethyst-throated-mountain-gem',
	// The ledger's own note: "Spizaetus tyrannus = Black Hawk-Eagle".
	'black-hawk-eagle': 'black-crested-eagle',
	// Same bird, longer form used as the photo key.
	'royal-flycatcher': 'tropical-royal-flycatcher',
	// The ledger spells Montezuma('s) Oropendola both ways across sites; the
	// photo is filed under the eBird spelling.
	'montezumas-oropendola': 'montezuma-oropendola'
};

/**
 * Resolve any site asset path against the deploy base, so images work both at
 * the root domain and under the GitHub Pages project URL.
 */
export function asset(path: string): string {
	if (!path) return '';
	if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
	return `${base}/${path.replace(/^\//, '')}`;
}

/**
 * URL for one of a photo's variants, from the ledger's bare filename.
 * Every image on the site goes through here — that is what made moving off the
 * Zyro CDN a change to this function rather than to hundreds of strings.
 */
export function imageUrl(filename: string, variant: ImageVariant = 'full'): string {
	if (!filename) return '';
	if (/^(https?:)?\/\//.test(filename)) return filename;
	const stem = filename.replace(/\.[^.]+$/, '');
	return asset(`images/${stem}-${variant}.webp`);
}

/** Square crop, for gallery thumbnails. */
export function thumbUrl(filename: string): string {
	return imageUrl(filename, 'sq');
}

/** The photo entry for a species, by display name. Undefined when we have none. */
export function photoFor(speciesName: string): LedgerPhoto | undefined {
	const slug = slugifySpecies(speciesName);
	return photos[slug] ?? photos[PHOTO_ALIASES[slug] ?? ''];
}

/** Primary image URL for a species, or '' when we have no photo of it. */
export function imageFor(speciesName: string, variant: ImageVariant = 'full'): string {
	const photo = photoFor(speciesName);
	return photo?.files[0] ? imageUrl(photo.files[0], variant) : '';
}

/** Photographer for a species' primary photo, or '' when none is required. */
export function creditFor(speciesName: string): string {
	return creditForIndex(speciesName, 0);
}

/** Photographer for one of a species' photos, by position in `files`. */
export function creditForIndex(speciesName: string, index: number): string {
	const photo = photoFor(speciesName);
	if (!photo) return '';
	return photo.credits?.[index] ?? photo.credit ?? '';
}

/**
 * Every photo we hold of a species, each with the right photographer beside it.
 * Read from the ledger rather than from a list baked into species.ts, so adding
 * a picture to the ledger is enough to make it appear.
 */
export function photosFor(
	speciesName: string,
	variant: ImageVariant = 'full'
): { src: string; credit: string }[] {
	const photo = photoFor(speciesName);
	if (!photo) return [];
	return photo.files.map((file, i) => ({
		src: imageUrl(file, variant),
		credit: photo.credits?.[i] ?? photo.credit ?? ''
	}));
}

export function getLocation(id: string): LedgerLocation | undefined {
	return locations[id];
}

export function allLocations(): (LedgerLocation & { id: string })[] {
	return Object.entries(locations).map(([id, l]) => ({ id, ...l }));
}

export function getLedgerTour(id: string): LedgerTour | undefined {
	return tours[id];
}

/**
 * Every species a tour can offer: the union of its sites' key species, plus
 * anything explicitly flagged must_show. Computed rather than hardcoded, so
 * changing a site's list updates every tour that visits it.
 */
export function speciesForTour(tourId: string): string[] {
	const tour = tours[tourId];
	if (!tour) return [];

	const seen = new Set<string>();
	for (const siteId of tour.sites) {
		for (const s of locations[siteId]?.key_species ?? []) seen.add(s);
	}
	for (const s of tour.must_show) seen.add(s);
	return [...seen];
}

/** Species a tour must illustrate, in the ledger's stated priority order. */
export function mustShowForTour(tourId: string): string[] {
	const tour = tours[tourId];
	if (!tour) return [];

	const seen = new Set(tour.must_show);
	for (const siteId of tour.sites) {
		for (const s of locations[siteId]?.must_show ?? []) seen.add(s);
	}
	return [...seen];
}

/**
 * Pick images for a list of species, honouring the ledger's coverage rule:
 * a named species should show *some* image, preferring starred and unused ones.
 * Species we have no photo of are dropped — callers can compare lengths to see
 * how many were skipped.
 */
export function galleryFor(
	speciesNames: string[],
	opts: { limit?: number; variant?: ImageVariant } = {}
): { species: string; file: string; credit: string; star: boolean }[] {
	const { limit, variant = 'sq' } = opts;

	const picked = speciesNames
		.map((species) => ({ species, photo: photoFor(species) }))
		.filter((x): x is { species: string; photo: LedgerPhoto } => !!x.photo?.files.length)
		.map(({ species, photo }) => ({
			species,
			file: imageUrl(photo.files[0], variant),
			credit: photo.credit,
			star: photo.star,
			unused: photo.used_on.length === 0
		}))
		// Prefer starred, then unused, but keep every species represented.
		.sort((a, b) => Number(b.star) - Number(a.star) || Number(b.unused) - Number(a.unused));

	return (limit ? picked.slice(0, limit) : picked).map(({ species, file, credit, star }) => ({
		species,
		file,
		credit,
		star
	}));
}

/** Species named somewhere in the ledger that we have no photo for. */
export function speciesWithoutPhotos(): string[] {
	const all = new Set<string>();
	for (const loc of Object.values(locations)) {
		for (const s of loc.key_species) all.add(s);
		for (const s of loc.must_show) all.add(s);
	}
	for (const t of Object.values(tours)) for (const s of t.must_show) all.add(s);
	return [...all].filter((s) => !photoFor(s)).sort();
}

/**
 * The subject of a photograph, looked up from its URL.
 *
 * Tour cards and tour heroes label their image with the name of the tour, which
 * is right when the picture is of a place and wrong when it is of a bird. The
 * Full Endemics hero is a Rose-bellied Bunting and the Montebello Lakes card is
 * a Resplendent Quetzal; both were announced to a screen reader, and to an
 * image search, as the name of a tour.
 *
 * Returns null for anything the ledger does not know, which is most landscapes,
 * so those keep whatever alt text they already have.
 */
const PHOTO_NAME_BY_STEM: Map<string, string> = (() => {
	const map = new Map<string, string>();
	for (const photo of Object.values(photos)) {
		for (const file of photo.files ?? []) {
			map.set(file.replace(/\.[^.]+$/, ''), photo.name);
		}
	}
	return map;
})();

export function photoSubject(src: string | undefined | null): string | null {
	if (!src) return null;
	const m = src.match(/(?:^|\/)images\/(.+?)-(?:full|md|card|sq|thumb|portrait)\.webp$/);
	if (!m) return null;
	return PHOTO_NAME_BY_STEM.get(m[1]) ?? null;
}

/** The photo's subject if the ledger knows it, otherwise what the caller had. */
export function altFor(src: string | undefined | null, fallback: string): string {
	return photoSubject(src) ?? fallback;
}
