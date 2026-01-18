import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  // This allows Astro to process your .jsx and Tailwind files
  integrations: [tailwind(), react()],
});