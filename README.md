# Portafolio de Daniel Cabañero Martínez

Mi portafolio web, con los proyectos de programación, multimedia y diseño que he hecho durante la carrera y el máster.

**Web:** https://danielcabanyero-porfolio-nu-swart.vercel.app

Hecho con [Astro](https://astro.build) y CSS.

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

Todos los proyectos están en `src/data/proyectos.ts`. Añade un bloque a la lista y se crean solos su cromo en la portada y su página:

```ts
{
  id: 'mi-proyecto', // dirección: /proyecto/mi-proyecto
  titulo: 'Mi proyecto',
  categoria: 'Página Web',
  filtros: ['programacion', 'diseño'], // programacion, multimedia, diseño u otros
  cromo: {
    imagen: 'https://...', // de Cloudinary, o un archivo de public/assets/
    entera: true, // opcional: muestra la imagen entera en vez de recortarla
    fondo: '#fff', // color detrás de la imagen
    color: '#123C7A', // rótulo del cromo y cabecera de su página
    tinta: '#fff', // texto sobre ese color
    doble: ['ordenador'], // opcional: pantallas en las que ocupa dos columnas
  },
  portada: 'https://...', // opcional: imagen al compartir el enlace (Cloudinary, o 1200x630 en public/assets/proyectos/)
  descripcion: 'De qué trata el proyecto.',
  enlaceRepo: 'https://github.com/...', // opcional, igual que enlaceDemo y trailer
  galeria: [
    { tipo: 'imagen', url: 'https://...' }, // imagen, video o youtube
  ],
},
```

La rejilla tiene 5 columnas en ordenador, 3 en tableta y 2 en móvil. Al añadir un proyecto, ajusta los cromos dobles (`doble`) si la última fila queda con huecos.

En los vídeos de YouTube, usa la dirección de inserción: `https://www.youtube.com/embed/...`. Si la miniatura sale gris, añade `miniatura: 'https://i.ytimg.com/vi/CÓDIGO/hqdefault.jpg'`.

## Estructura

```text
public/              Iconos, imágenes, tipografías y robots.txt
src/
├── components/      Secciones de la web (portada, cromos, contacto...)
├── data/            Datos de los proyectos
├── layouts/         Estructura común y etiquetas para buscadores y redes
├── pages/           Inicio y página de cada proyecto
├── styles/          Estilos comunes, de la portada y de los proyectos
└── utils/           Imágenes reducidas y textos para compartir
```

Los iconos de `public/assets/cromos/` están hechos con [Font Awesome Free](https://fontawesome.com) (CC BY 4.0).

Si cambia el dominio, hay que actualizarlo en `astro.config.mjs` y en `public/robots.txt`.
