// Turns raw footage and photos in media-raw/ into web-ready files. Run: npm run media
//   hero.mov      -> public/media/hero.mp4 (silent loop) + hero-poster.jpg
//   any-name.mov  -> public/media/any-name.mp4, src/assets/portfolio/any-name.jpg
//   any-name.jpg  -> src/assets/portfolio/any-name.jpg
// Files that are already up to date are skipped. Originals are never changed.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { parse, join } from 'node:path';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const RAW = 'media-raw', VIDEO = 'public/media', STILL = 'src/assets/portfolio';
[RAW, VIDEO, STILL].forEach((d) => mkdirSync(d, { recursive: true }));

const run = (...args) => {
  const r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) throw new Error('ffmpeg could not process this file');
};
// Limit the short side, never enlarge, keep dimensions even as H.264 requires.
const fit = (short) =>
  `scale='if(gt(iw,ih),-2,min(${short},trunc(iw/2)*2))':'if(gt(iw,ih),min(${short},trunc(ih/2)*2),-2)',format=yuv420p`;
const h264 = (crf) => ['-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-movflags', '+faststart'];
const fresh = (src, outs) => outs.every((o) => existsSync(o) && statSync(o).mtimeMs >= statSync(src).mtimeMs);

let failed = 0;
for (const file of readdirSync(RAW)) {
  const src = join(RAW, file);
  const { name, ext } = parse(file);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  try {
    if (/^\.(mp4|mov|m4v|webm|mkv)$/i.test(ext)) {
      const full = join(VIDEO, `${slug}.mp4`);
      if (slug === 'hero') {
        const poster = join(VIDEO, 'hero-poster.jpg');
        if (fresh(src, [full, poster])) continue;
        run('-i', src, '-t', '20', '-an', '-vf', fit(900), '-fpsmax', '30', ...h264(28), full);
        run('-i', full, '-frames:v', '1', '-q:v', '4', poster);
      } else {
        const still = join(STILL, `${slug}.jpg`);
        if (fresh(src, [full, still])) continue;
        run('-i', src, '-vf', fit(1080), '-fpsmax', '30', ...h264(24), '-c:a', 'aac', '-b:a', '128k', full);
        run('-i', full, '-vf', 'thumbnail', '-frames:v', '1', '-q:v', '2', still);
      }
    } else if (/^\.(jpe?g|png|webp|tiff?)$/i.test(ext)) {
      const out = join(STILL, `${slug}.jpg`);
      if (fresh(src, [out])) continue;
      await sharp(src).rotate().resize(2000, 2000, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 88 }).toFile(out);
    } else continue;
    console.log(`Done: ${file} -> ${slug}`);
  } catch (e) {
    failed++;
    console.error(`Failed: ${file}: ${e.message}`);
  }
}
process.exitCode = failed ? 1 : 0;
