import { error } from '@sveltejs/kit';
import { tourDetails, getTourDetail } from '$lib/data/tourDetails';
import { draftTours } from '$lib/data/draftTours';
import { dev } from '$app/environment';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => tourDetails.map((t) => ({ slug: t.slug }));

export const load: PageLoad = ({ params }) => {
	// Drafts render on the local dev server only; the build never sees them.
	const tour =
		getTourDetail(params.slug) ?? (dev ? draftTours.find((t) => t.slug === params.slug) : undefined);
	if (!tour) {
		error(404, 'Tour not found');
	}
	return { tour };
};
