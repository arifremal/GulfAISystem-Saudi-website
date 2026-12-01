/**
 * Builds the homepage hero background from the supplied photograph
 * (public/assets/home-hero/hero-main.jpg). The image is not cropped or edited;
 * it is only re-encoded as AVIF/WebP. The source is 1024px wide, so nothing is upscaled.
 *
 * Run: node scripts/optimize-home-hero.mjs
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dir = path.resolve(__dirname, '..', 'public', 'assets', 'home-hero')
const src = path.join(dir, 'hero-main.jpg')

const WIDTHS = [640, 1024]

for (const w of WIDTHS) {
  await sharp(src).resize({ width: w }).webp({ quality: 82, effort: 5 }).toFile(path.join(dir, `hero-main-${w}.webp`))
  await sharp(src).resize({ width: w }).avif({ quality: 60, effort: 5 }).toFile(path.join(dir, `hero-main-${w}.avif`))
}

for (const f of await fs.readdir(dir)) {
  const s = await fs.stat(path.join(dir, f))
  if (s.isFile()) console.log(f, Math.round(s.size / 1024) + ' KB')
}
