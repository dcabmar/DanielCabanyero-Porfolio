import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Si cambias de dominio, actualízalo aquí y en public/robots.txt
  site: 'https://danielcabanyero-porfolio-nu-swart.vercel.app',
  integrations: [sitemap()],
  // Los proyectos están ahora en la portada; los enlaces antiguos siguen funcionando
  redirects: {
    '/proyectos': '/#proyectos',
  },
});
