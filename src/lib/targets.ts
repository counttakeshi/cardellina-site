/**
 * The visitor's target list: birds ticked in the bird library, handed to the
 * trip planner.
 *
 * Carried two ways. The library links to /plan?birds=..., which survives being
 * copied or emailed, and the list is also kept in this browser, so a visitor
 * who wanders off and comes back to "Plan a trip" from the nav still finds it.
 * Pages are prerendered, so both are read in the browser only.
 */
const KEY = 'cardellina:targets';
const SEP = '|';

export function saveTargets(names: string[]): void {
	try {
		if (names.length) localStorage.setItem(KEY, names.join(SEP));
		else localStorage.removeItem(KEY);
	} catch {
		// Private windows and blocked storage: the link still carries the list.
	}
}

export function storedTargets(): string[] {
	try {
		return (localStorage.getItem(KEY) ?? '').split(SEP).filter(Boolean);
	} catch {
		return [];
	}
}

/** The list from a ?birds= query if there is one, otherwise from this browser. */
export function readTargets(search: string): string[] {
	const fromLink = new URLSearchParams(search).get('birds');
	if (fromLink) {
		const names = fromLink.split(SEP).map((s) => s.trim()).filter(Boolean);
		saveTargets(names);
		return names;
	}
	return storedTargets();
}

export function planLink(base: string, names: string[]): string {
	return `${base}/plan?birds=${encodeURIComponent(names.join(SEP))}`;
}
