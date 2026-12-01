/**
 * Re-cut a photo's square variants (sq 600, thumb 420) around a chosen point,
 * for the photos where the automatic "attention" crop cut the bird off.
 *
 * Each entry is the image stem, the bird's centre as fractions of the full
 * photo's width and height, and the square's side as a fraction of the
 * photo's shorter side. Read the centre off a gridded copy of the -full.webp.
 *
 * Run: node scripts/recrop.mjs
 * Re-running is safe: it always works from the untouched -full.webp.
 */
import { join } from 'node:path';
import sharp from 'sharp';

const IMG = 'static/images';

/** [stem, centreX, centreY, side]. Checked by eye on 27 Nov 2026. */
const CROPS = [
	['horned-guan-mv02ExGWQJC0k2xv', 0.55, 0.52, 0.75],
	['lovely-cotinga-kMeBqQD8MqFZoxbw', 0.51, 0.47, 0.9],
	['red-faced-warbler-sergio', 0.47, 0.62, 0.75],
	['crested-guan-CKPoAxdUhmbgjmxZ', 0.55, 0.47, 0.85],
	['lesser-ground-cuckoo-sergio', 0.52, 0.58, 0.8],
	['black-headed-trogon-8fNX9TIpLIQYBb1q', 0.5, 0.5, 0.85],
	['gartered-trogon-intense-Yg2qzJnl2RCoEXwK', 0.5, 0.42, 1],
	['1759259147357-Y4LPxjKeznsOKOKp', 0.5, 0.42, 1],
	['white-tipped-dove-mccoQMMMqHQh5lRi', 0.47, 0.5, 1],
	['pink-headed-warbler-3-qDv5NS68FdQ7onyM', 0.46, 0.6, 0.85],
	['sabes_aves_blue-crowned_chlorophonia-1-YD0w1yZbj5fb90o7', 0.52, 0.35, 0.7],
	['guatemalan-tyrannulet-HFmbr5dlTSRWWVe9', 0.5, 0.52, 0.85],
	['banded-wren-YanqLvXMD1UNgz3v', 0.52, 0.5, 0.85],
	['rose-throated-becarad-A1aPGVEonbhDZBaW', 0.57, 0.52, 0.9],
	['sabes_aves_basilina_leucotis-KRKtKHveZzcPOm7i', 0.47, 0.68, 0.65],
	['northern-emerald-toucanet-andres-1', 0.5, 0.36, 1],
	['keel-billed-toucan-N3wJ3xiANHuwBTFC', 0.5, 0.5, 0.6],
	['orange-breasted-bunting-sergio', 0.53, 0.45, 0.5],
	['slender-sheartail-andres-2', 0.45, 0.52, 0.6],
	// Homepage trip-card strips, 1 Dec 2026: centred so they sit in the middle of a narrow slot.
	['pink-headed-warbler-1-aLtT3eAXkiqtjRWh', 0.51, 0.47, 0.8],
	['belted-flycatcher-great-photo-iZzV6wprekrFaMzq', 0.5, 0.52, 0.9],
	['agami-heron-CwzZQHYqe6AfiDTq', 0.45, 0.5, 1],
	['long-tailed-manakin-photo_-jaime-pa-c-rez-AoPWPGpV7yI0kkl5', 0.5, 0.5, 1],
	['wine-throated-hummingbird-1KaFhnbxIE9aAt0U', 0.52, 0.52, 0.85],
	// The people, not the bird: centred on the guests.
	['montebello-lakes-viewpoint-guests', 0.57, 0.72, 0.64],
	['guests-birding-forest-edge', 0.325, 0.5, 0.78],
	// Lowland Jungles gallery: keep the painted figure's head in frame.
	['bonampak-mural-detail', 0.5, 0.45, 1]
];

for (const [stem, cx, cy, side] of CROPS) {
	const src = join(IMG, `${stem}-full.webp`);
	const { width: w, height: h } = await sharp(src).metadata();
	const s = Math.round(Math.min(w, h) * side);
	const left = Math.max(0, Math.min(w - s, Math.round(cx * w - s / 2)));
	const top = Math.max(0, Math.min(h - s, Math.round(cy * h - s / 2)));
	const square = await sharp(src).extract({ left, top, width: s, height: s }).toBuffer();
	await sharp(square).resize(600, 600).webp({ quality: 76 }).toFile(join(IMG, `${stem}-sq.webp`));
	await sharp(square).resize(420, 420).webp({ quality: 76 }).toFile(join(IMG, `${stem}-thumb.webp`));
	console.log(`${stem}: ${s}px square from ${w}x${h}`);
}
