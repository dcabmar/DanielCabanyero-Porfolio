import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Si cambias de dominio, actualízalo aquí y en public/robots.txt
  site: 'https://danielcabanyero-porfolio-nu-swart.vercel.app',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
