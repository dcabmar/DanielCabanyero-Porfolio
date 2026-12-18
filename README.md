# Portafolio de Daniel Cabañero Martínez

Mi portafolio web, con los proyectos de programación, multimedia y diseño que he hecho durante la carrera y el máster.

**Web:** https://danielcabanyero-porfolio-nu-swart.vercel.app

Hecho con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

## Verlo en local

Necesitas Node.js 22.12 o superior.

```sh
npm install
npm run dev
```

La web se abre en http://localhost:4321 y se actualiza al guardar cambios.

| Comando           | Qué hace                                    |
| :---------------- | :------------------------------------------ |
| `npm run dev`     | Arranca la web en local para trabajar       |
| `npm run build`   | Genera la versión final en `dist/`          |
| `npm run preview` | Muestra en local la versión final generada  |

## Añadir un proyecto

Todos los proyectos están en `src/data/proyectos.ts`. Añade un bloque a la lista y se crean solas la tarjeta y su página:

```ts
{
  id: 'mi-proyecto', // dirección: /proyecto/mi-proyecto
  titulo: 'Mi proyecto',
  categoria: 'Página Web',
  filtros: ['programacion', 'diseño'], // programacion, multimedia, diseño u otros
  icono: 'fa-code', // icono de la tarjeta, de fontawesome.com (gratuitos, estilo solid)
  portada: 'https://...', // opcional: imagen de Cloudinary al compartir el enlace
  descripcion: 'De qué trata el proyecto.',
  enlaceRepo: 'https://github.com/...', // opcional, igual que enlaceDemo y trailer
  galeria: [
    { tipo: 'imagen', url: 'https://...' }, // imagen, video o youtube
  ],
},
```

En los vídeos de YouTube, usa la dirección de inserción: `https://www.youtube.com/embed/...`.

## Estructura

```text
public/              Iconos, imágenes y robots.txt
src/
├── components/      Secciones de la web (cabecera, contacto, tarjetas...)
├── data/            Datos de los proyectos
├── layouts/         Estructura común y etiquetas para buscadores y redes
├── pages/           Inicio, proyectos y página de cada proyecto
├── styles/          Estilos globales
└── utils/           Textos e imágenes para compartir
```

Si cambia el dominio, hay que actualizarlo en `astro.config.mjs` y en `public/robots.txt`.
