import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

// Keep the original URLs for citations, social previews and full-size views.
export async function prepareImages() {
  const source = 'public/assets/img/blog';
  const output = 'public/assets/atlas';
  await mkdir(output, { recursive: true });
  const files = (await readdir(source)).filter(file => /\.(png|jpe?g|webp)$/i.test(file));
  async function worker() {
    while (files.length) {
      const file = files.pop();
      const original = path.join(source, file);
      const { mtimeMs, size } = await stat(original);
      const widths = [640];
      if (size > 300000 || /triplice-fronteira|nova-capital-administrativa|whittier/.test(file)) widths.push(1600);
      for (const width of widths) {
        const target = path.join(output, width + '-' + file + '.webp');
        if ((await stat(target).catch(() => null))?.mtimeMs >= mtimeMs) continue;
        await sharp(original).rotate().resize({width, withoutEnlargement:true})
          .webp({quality:width === 640 ? 78 : 84, effort:3}).toFile(target);
      }
    }
  }
  await Promise.all(Array.from({ length: 3 }, worker));
}

