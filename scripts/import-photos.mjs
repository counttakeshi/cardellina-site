/**
 * Turns original photographs into the five variants the site serves, and
 * prints the ledger entries to paste.
 *
 * Earlier batches (Sergio's, September 2026) were converted by hand. This does
 * the same thing repeatably:
 *
 *   full  — longest side up to 1600px
 *   md    — longest side up to 800px
 *   card  — 800x600 crop
 *   sq    — 600x600 crop
 *   thumb — 420x420 crop
 *
 * The crops use sharp's "attention" strategy, which finds the bird far more
 * often than a centre crop does. Where it doesn't, give the photo a `position`
 * ("top", "left", "right top" ...) and run it again.
 *
 * Input is a JSON file listing the photos:
 *   [{ "src": "C:/.../DSC_1234.jpg", "stem": "slender-sheartail-andres-1",
 *      "position": "attention" }]
 *
 * Run: node scripts/import-photos.mjs batch.json
 * Then: node scripts/image-sizes.mjs
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const IMG = join(dirname(fileURLToPath(import.meta.url)), '..', 'static', 'images');

const list = JSON.parse(readFileSync(process.argv[2], 'utf8'));

for (const { src, stem, position = 'attention', extract, force = false } of list) {
	if (!existsSync(src)) {
		console.log(`  missing  ${src}`);
		continue;
	}
	if (!force && existsSync(join(IMG, `${stem}-full.webp`))) {
		console.log(`  exists   ${stem}`);
		continue;
	}
	// `extract` trims the original first, as fractions [x0, y0, x1, y1], for a
	// bird that is small in a big frame.
	let input = await sharp(src).rotate().toBuffer();
	if (extract) {
		const { width, height } = await sharp(input).metadata();
		const [x0, y0, x1, y1] = extract;
		input = await sharp(input)
			.extract({
				left: Math.round(x0 * width),
				top: Math.round(y0 * height),
				width: Math.round((x1 - x0) * width),
				height: Math.round((y1 - y0) * height)
			})
			.toBuffer();
	}
	const base = () => sharp(input);
	const pos = position === 'attention' ? sharp.strategy.attention : position;

	await base()
		.resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
		.webp({ quality: 80 })
		.toFile(join(IMG, `${stem}-full.webp`));
	await base()
		.resize(800, 800, { fit: 'inside', withoutEnlargement: true })
		.webp({ quality: 80 })
		.toFile(join(IMG, `${stem}-md.webp`));
	await base()
		.resize(800, 600, { fit: 'cover', position: pos })
		.webp({ quality: 76 })
		.toFile(join(IMG, `${stem}-card.webp`));
	await base()
		.resize(600, 600, { fit: 'cover', position: pos })
		.webp({ quality: 76 })
		.toFile(join(IMG, `${stem}-sq.webp`));
	await base()
		.resize(420, 420, { fit: 'cover', position: pos })
		.webp({ quality: 76 })
		.toFile(join(IMG, `${stem}-thumb.webp`));
	console.log(`  made     ${stem}`);
}
