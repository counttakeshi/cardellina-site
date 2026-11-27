/**
 * Contact sheet of every photo in a folder, numbered, for choosing which to use.
 * Run: node scripts/contact-sheet.mjs <folder> <out.jpg>
 */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const [dir, out] = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => /\.(jpe?g|png|heic|tif?f)$/i.test(f)).sort();
const W = 300, H = 300, COLS = 6;
const rows = Math.ceil(files.length / COLS);
const tiles = [];
for (const [i, f] of files.entries()) {
	let buf;
	try {
		buf = await sharp(join(dir, f)).rotate().resize(W, H, { fit: 'contain', background: '#222' }).jpeg().toBuffer();
	} catch {
		continue;
	}
	const label = Buffer.from(
		`<svg width="${W}" height="26"><rect width="${W}" height="26" fill="#000" opacity="0.6"/><text x="6" y="19" font-size="16" font-family="sans-serif" fill="#fff">${i + 1}. ${f}</text></svg>`
	);
	tiles.push({ input: buf, left: (i % COLS) * W, top: Math.floor(i / COLS) * H });
	tiles.push({ input: label, left: (i % COLS) * W, top: Math.floor(i / COLS) * H });
}
await sharp({ create: { width: COLS * W, height: Math.max(rows, 1) * H, channels: 3, background: '#111' } })
	.composite(tiles)
	.jpeg({ quality: 80 })
	.toFile(out);
console.log(files.map((f, i) => `${i + 1}. ${f}`).join('\n'));
