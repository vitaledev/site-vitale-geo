import postcss from 'postcss';
import tailwind from 'tailwindcss';
import config from '../tailwind.config.mjs';
import { writeFile } from 'node:fs/promises';

// The standalone games and maps live outside Astro's page tree.
export async function prepareStyles() {
  const plugin = tailwind({
    ...config,
    content: ['public/jogos/*/index.html','public/ferramentas/*/index.html','public/assets/js/{game,tools}.js'],
    safelist: ['hidden','flex','block','inline-flex','grid','text-white','bg-white','opacity-0','opacity-100','w-full']
  });
  const result = await postcss([plugin]).process('@tailwind base; @tailwind components; @tailwind utilities;', {from:undefined});
  await writeFile('public/assets/css/utilities.css',result.css);
}
