import { prepareStyles } from './scripts/atlas-styles.mjs';
import { prepareImages } from './scripts/atlas-images.mjs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.vitalegeo.com.br',
  integrations: [
    { name: 'atlas-images', hooks: { 'astro:config:setup': async () => { await Promise.all([prepareImages(),prepareStyles()]); } } },
    react()
  ],
  vite: {
    resolve: {
      preserveSymlinks: true
    }
  }
});
