import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// Served from https://kent6682.github.io/apcs-study/
export default defineConfig({
  site: 'https://kent6682.github.io',
  base: '/apcs-study',
  trailingSlash: 'always',
  integrations: [react(), mdx()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
