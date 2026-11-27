<script lang="ts">
	import { GTM_CONTAINER_ID } from '$lib/config';
	import { consentRequired, storedChoice, type ConsentChoice } from '$lib/consent';

	interface Props {
		/** Set by the cookie banner the moment someone answers, as for Clarity. */
		choice?: ConsentChoice | null;
	}
	let { choice = null }: Props = $props();

	let loaded = false;

	/**
	 * Google Tag Manager, which carries Google Analytics. It follows the same
	 * rule as Clarity: where consent is required it is not loaded at all until
	 * it is given, and everywhere else it loads without claiming any consent.
	 *
	 * This is Google's standard container loader. It pushes the `gtm.js` start
	 * event that GTM's "All Pages" trigger waits for, so the GA4 page view
	 * fires. `gtag` is defined too, for the consent defaults: we run no ads, so
	 * the advertising signals are always denied.
	 */
	function load(id: string, analytics: 'granted' | 'denied') {
		if (loaded) return;
		loaded = true;
		const w = window as unknown as { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void };
		w.dataLayer = w.dataLayer || [];
		w.gtag = function () {
			// gtag must push the arguments object itself, not an array copy.
			// eslint-disable-next-line prefer-rest-params
			w.dataLayer.push(arguments);
		};
		w.gtag('consent', 'default', {
			analytics_storage: analytics,
			ad_storage: 'denied',
			ad_user_data: 'denied',
			ad_personalization: 'denied'
		});
		w.gtag('js', new Date());
		w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
		const s = document.createElement('script');
		s.async = true;
		s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
		document.head.appendChild(s);
	}

	$effect(() => {
		if (!GTM_CONTAINER_ID) return;
		// Local previews would otherwise show up in Analytics as visits.
		if (['localhost', '127.0.0.1'].includes(window.location.hostname)) return;
		const decided = choice ?? storedChoice();
		if (consentRequired()) {
			if (decided === 'granted') load(GTM_CONTAINER_ID, 'granted');
			return;
		}
		load(GTM_CONTAINER_ID, decided === 'denied' ? 'denied' : 'granted');
	});
</script>
