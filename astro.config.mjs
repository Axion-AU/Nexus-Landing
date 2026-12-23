// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Provisional canonical origin. Set this to the real deployment URL
  // before publishing; robots.txt, the sitemap and canonical tags follow it.
  site: 'https://nexus.axionventures.com.au',
  output: 'static',
  compressHTML: true,
});
