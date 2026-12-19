// Todos los proyectos del portafolio, en el orden en que se muestran.
// Para añadir uno, copia un bloque y cambia sus datos: su cromo en la portada
// y su página /proyecto/<id> se generan solos.

export type Filtro = 'programacion' | 'multimedia' | 'diseño' | 'otros';

export interface Media {
  tipo: 'imagen' | 'video' | 'youtube';
  url: string;
  /** Solo si la miniatura de YouTube sale gris: algunos vídeos no la tienen en alta calidad */
  miniatura?: string;
}

export type Pantalla = 'ordenador' | 'tableta' | 'movil';

/** Aspecto del cromo en la portada y colores de la página del proyecto */
export interface Cromo {
  imagen: string;
  /** Muestra la imagen entera en vez de recortarla para llenar el cromo */
  entera?: boolean;
  /** Color detrás de la imagen */
  fondo: string;
  /** Color del rótulo y de la cabecera de su página, y color de su texto */
  color: string;
  tinta: string;
  /**
   * Pantallas en las que el cromo ocupa dos columnas. La rejilla tiene 5 columnas
   * en ordenador, 3 en tableta y 2 en móvil: si cambias esto, revisa que no
   * queden huecos al final de las filas.
   */
  doble?: Pantalla[];
}

export interface Proyecto {
  /** Dirección de la página: /proyecto/<id> */
  id: string;
  titulo: string;
  /** Texto pequeño que aparece sobre el título en la página del proyecto */
  categoria: string;
  /** Botones de filtro en los que aparece el cromo */
  filtros: Filtro[];
  cromo: Cromo;
  /** Imagen propia que sale al compartir el enlace (de Cloudinary, o un archivo de 1200x630 en public); si falta, se usa la general */
  portada?: string;
  descripcion: string;
  /** Los botones de enlace solo aparecen si se indican */
  enlaceRepo?: string;
  enlaceDemo?: string;
  trailer?: string;
  /** La página no repite en la galería la imagen del cromo, salvo que se indique aquí */
  portadaEnGaleria?: boolean;
  /** Si está vacía, la página no muestra la sección "Galería" */
  galeria: Media[];
}

export const proyectos: Proyecto[] = [
  {
    id: 'jumper',
    titulo: 'Jumper',
    categoria: 'Aplicación Multi-funcional',
    filtros: ['programacion', 'multimedia'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774887217/Jumper_cover.png',
      entera: true,
      fondo: '#fff',
      color: '#BFE3F2',
      tinta: '#0F2A3A',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774887217/Jumper_cover.png',
    descripcion: 'He aquí nuestro proyecto de final de curso de primero de carrera. Este unía los conocimientos de varias asignaturas del año: programación, arquitectura de redes, física y matemáticas. Creamos una aplicación con Python que se comunica con otra aplicación móvil y representa los datos de diversas formas. En el vídeo, de cuya edición me encargué personalmente, hay más detalles de la aplicación.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/Ho4YbvrDhwc?si=kkWlAEtVw5Lmtizm' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774887217/Jumper_cover.png' },
    ],
  },
  {
    id: 'carcassone',
    titulo: 'Recreación Web del Carcassonne',
    categoria: 'Página Web',
    filtros: ['programacion'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774889662/Favicon_xyald9.png',
      entera: true,
      fondo: '#fff',
      color: '#123C7A',
      tinta: '#FFE7A8',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774889662/Favicon_xyald9.png',
    descripcion: 'Para un proyecto en grupo de segundo de carrera decidimos convertir un juego de mesa en una página web y optamos por el Carcassonne. Este proyecto fue un reto importante para los conocimientos que teníamos entonces. Pero tuvo un resultado satisfactorio.',
    enlaceRepo: 'https://github.com/ToniTormo/TecWeb_P-Final/tree/main',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/UFAtFWs1pt8?si=k7sREzf0OetUSmA1' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774889662/Favicon_xyald9.png' },
    ],
  },
  {
    id: 'clicker',
    titulo: 'ETSIT Clicker',
    categoria: 'Aplicación Móvil',
    filtros: ['programacion'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774891610/GTDM_g617bj.png',
      fondo: '#f00',
      color: '#C4100C',
      tinta: '#fff',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774891610/GTDM_g617bj.png',
    descripcion: 'En segundo de carrera diseñé y programé una aplicación de móvil en Android Studio usando Java. Opté por hacer un juego del estilo Cookie Clicker pero inspirado en el proceso de titulación de mi carrera. El archivo APK está en GitHub por si queréis probarlo.',
    enlaceRepo: 'https://github.com/dcabmar/GTDM-Clicker',
    galeria: [
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774891610/Clicker1_oi39ji.jpg' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774891610/Clicker2_jx3xr5.jpg' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1774891610/GTDM_g617bj.png' },
    ],
  },
  {
    id: 'RV',
    titulo: 'Simulador de alimentar palomas',
    categoria: 'Entorno VR',
    filtros: ['programacion', 'diseño'],
    cromo: {
      imagen: '/assets/cromos/RV.svg',
      fondo: '#8FD3F0',
      color: '#B9C4CE',
      tinta: '#1D2630',
    },
    descripcion: 'En una asignatura de Realidad Virtual se nos encargó montar un entorno de Unity con funcionalidades personalizadas para ser usado con unas gafas de RV. Mis compañeros y yo optamos por un parque en el que tu personaje alimenta a las palomas con pan. Nos encargamos de diseñar algunos modelos 3D y de programar el entorno. Además incorporamos una animación hecha con Motion Capture en un laboratorio de nuestra facultad.',
    enlaceRepo: 'https://github.com/dcabmar/VR_Pidgeon_Feeding/tree/main',
    galeria: [],
  },
  {
    id: 'FR',
    titulo: 'Reconocimiento Facial',
    categoria: 'Aplicación de IA',
    filtros: ['programacion'],
    cromo: {
      imagen: '/assets/cromos/FR.svg',
      fondo: '#FBAE78',
      color: '#8FB3CC',
      tinta: '#10202E',
    },
    descripcion: 'En tercero de carrera desarrollamos varios sistemas de reconocimiento facial para la asignatura de Imagen y Vídeo digital. Estos hacían uso de modelos de aprendizaje para poder identificar correctamente los rostros. Para entrenar el algoritmo usamos fotos de youtubers e influencers, además de algunas nuestras. Así conseguimos un sistema que reconoce caras en fotos, otro en vídeos y uno en tiempo real, haciendo uso de una webcam.',
    enlaceRepo: 'https://github.com/dcabmar/Facial_Recognition',
    galeria: [
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775046103/FR1_ilujjn.avif' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775046103/FR2_vivkro.avif' },
    ],
  },
  {
    id: 'Voz',
    titulo: 'Resonance',
    categoria: 'Página Web',
    filtros: ['programacion', 'multimedia'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775054975/Resonance_ht6kwv.avif',
      fondo: '#000',
      color: '#0C3B40',
      tinta: '#C9FFE4',
    },
    descripcion: 'En tercero de carrera, para la asignatura de voz y audio digital, desarrollé una página web que aplica efectos a una grabación de audio. Gracias a una librería de JavaScript, pude recrear los efectos de chorus, reverb y eco. Además compuse unas bases para poder improvisar encima de ellas.',
    enlaceRepo: 'https://github.com/dcabmar/Pryct_VOZ/tree/main',
    galeria: [
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775054975/Resonance_ht6kwv.avif' },
    ],
  },
  {
    id: '2DGame',
    titulo: 'Escudos de Katzenpisse',
    categoria: 'Videojuego 2D',
    filtros: ['programacion', 'diseño'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775244522/Moneda_oro_voqqom.png',
      entera: true,
      fondo: '#3F8F3A',
      color: '#7CC142',
      tinta: '#12280A',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775244522/Moneda_oro_voqqom.png',
    descripcion: 'En cuarto de carrera se nos mandó diseñar y programar un videojuego 2D en Unity. Como nos dieron libertad creativa, mi compañero y yo decidimos hacer un Tower Defense en pixel art. Nos encargamos de diseñar todos los personajes, entornos y objetos de la interfaz. Os dejo el enlace a GitHub con el código y el vídeo explicativo. Si queréis jugarlo, solo necesitáis la carpeta "EDK". En ella está el ejecutable.',
    enlaceRepo: 'https://github.com/ToniTormo/Games-Juego2D/tree/main',
    galeria: [
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775244524/KP1_w3esze.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775244526/KP2_jrghli.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775244522/Moneda_oro_voqqom.png' },
    ],
  },
  {
    id: 'IoT',
    titulo: 'IoT Emergency System',
    categoria: 'Entorno IoT',
    filtros: ['programacion'],
    cromo: {
      imagen: '/assets/cromos/IoT.svg',
      fondo: '#F2594B',
      color: '#123A4A',
      tinta: '#D8F3FF',
      doble: ['tableta'],
    },
    descripcion: 'En cuarto de carrera diseñamos de forma individual sistemas que hicieran uso del Internet of Things. En mi caso diseñé un sistema de control y prevención de emergencias. Este usa una red de sensores para reaccionar ante posibles accidentes y unos drones con cámara que envían información visual a una central de análisis. Utilicé Python para diseñar varios programas para crear y actualizar entidades junto a una máquina virtual para poder hacer la simulación del sistema.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/WhGMgzNxJ5g?si=IEG4JZDh-BRgWfqr' },
    ],
  },
  {
    id: '3DGame',
    titulo: 'Proyecto Blorg: Gelatina en problemas',
    categoria: 'Videojuego 3D',
    filtros: ['programacion', 'diseño'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775251944/portada_mtca9e.png',
      entera: true,
      fondo: '#C9C9C9',
      color: '#FF7A1A',
      tinta: '#2A1200',
      doble: ['ordenador', 'tableta', 'movil'],
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775251943/Blorg3_fk8rox.png',
    descripcion: 'Segundo videojuego creado durante la carrera. Esta vez en 3D. Elaboramos un juego de plataformas en primera persona con 3 niveles distintos. En cada uno se ha de resolver distintos puzles para poder avanzar. Diseñamos todos los niveles y objetos en Blender y luego programamos el juego en Unity.',
    enlaceRepo: 'https://github.com/dcabmar/3D_Videogame',
    galeria: [
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775251944/portada_mtca9e.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775251943/Blorg2_jnzyaw.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775251943/Blorg1_idxswq.png' },
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/APsTvvxrn8c?si=pLq4ksTMIiT5yrt0' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775251943/Blorg3_fk8rox.png' },
    ],
  },
  {
    id: 'TFG',
    titulo: 'MELO-BLOB',
    categoria: 'Trabajo Final de Grado',
    filtros: ['programacion', 'diseño', 'multimedia'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775335381/TFG_d4t77v.png',
      entera: true,
      fondo: '#000',
      color: '#B6F23C',
      tinta: '#11210A',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775335381/TFG_d4t77v.png',
    descripcion: 'He aquí mi Trabajo de Fin de Grado. Melo-Blob es un híbrido entre videojuego musical y aplicación para entrenamiento cognitivo, el cual diseñé usando los programas Unity, Reaper y Pixelorama. Para saber más detalles os dejo un vídeo que hice con IA explicando el proceso de creación del proyecto. También tenéis un enlace al resultado final por si queréis probarlo.',
    enlaceRepo: 'https://github.com/dcabmar/MELOBLOB-TFG',
    enlaceDemo: 'https://danix3000.itch.io/meloblob',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/2hE8D6xRy4I?si=qFMMx5VuJaMv2N3Z' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775335381/TFG_d4t77v.png' },
    ],
  },
  {
    id: 'ML',
    titulo: 'Loan Payback Prediction',
    categoria: 'Aplicación de Data Science y Machine Learning',
    filtros: ['programacion'],
    cromo: {
      imagen: '/assets/cromos/ML.svg',
      fondo: '#FFCB1F',
      color: '#2F3F9E',
      tinta: '#fff',
    },
    descripcion: 'Uno de mis primeros proyectos del Máster. Utilicé Machine Learning para crear un modelo capaz de predecir si los clientes de un banco iban a ser capaces de devolver un préstamo. Apliqué mis nuevos conocimientos de Data Science y Big Data para analizar un gran volumen de datos, filtrarlos y extraer tanto características como correlaciones entre estos. Posteriormente, diseñamos en equipo un pipeline que entrenaba y comparaba distintos tipos de modelos de ML para ver cuál daba mejores resultados.',
    galeria: [
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336342/ML1_mygsqn.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336342/ML2_vsyrmy.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336342/ML3_vxdqyu.png' },
    ],
  },
  {
    id: 'DL',
    titulo: 'Urban Audio Classificator',
    categoria: 'Aplicación de Data Science y Deep Learning',
    filtros: ['programacion'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336876/DL3_r89vuf.png',
      fondo: '#fff',
      color: '#3B0F5C',
      tinta: '#FFD39A',
      doble: ['ordenador', 'tableta', 'movil'],
    },
    descripcion: 'Utilizando mis nuevos conocimientos de Deep Learning desarrollé un clasificador de sonidos urbanos. Diseñé dos Redes Neuronales para clasificar los fragmentos de audio, con el objetivo de compararlas y ver qué estrategia es mejor. El proceso consistió en normalizar los archivos de audio, crear los espectrogramas de cada uno, diseñar los modelos, entrenarlos y compararlos. En este proyecto compitieron una Red Convolucional (CNN) creada desde cero y otra red que usaba Transfer Learning.',
    galeria: [
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336875/DL2_kf9nql.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336876/DL3_r89vuf.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336876/DL1_lj7xsm.png' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1775336876/DL4_omyuiy.png' },
    ],
  },
  {
    id: 'narlen',
    titulo: 'The Last Adventure',
    categoria: 'Cortometraje',
    filtros: ['multimedia', 'diseño'],
    cromo: {
      imagen: '/assets/cromos/narlen.svg',
      fondo: '#B79BEA',
      color: '#4A1F7A',
      tinta: '#fff',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776270396/stick_uvfgc1.png',
    descripcion: 'Os presento "The Last Adventure". Hicimos este cortometraje como proyecto final en la asignatura de Narrativa y Lenguaje Audiovisual. Después de varios días de grabación, me encargué de editar el corto montando el vídeo, aplicando efectos visuales y componiendo la música. Os dejo el link de YouTube para que lo podáis ver. No es perfecto, pero se hizo lo que se pudo con lo que había.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/YEVyAt9QOiU?si=lf7ydrAAmWzqg4VU' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776270396/stick_uvfgc1.png' },
    ],
  },
  {
    id: 'poliwood',
    titulo: 'Presentación de Poliwood',
    categoria: 'Vídeo de presentación',
    filtros: ['multimedia'],
    cromo: {
      imagen: 'https://i.ytimg.com/vi/tNmXpR__GjA/maxresdefault.jpg',
      entera: true,
      fondo: '#000',
      color: '#0A2A38',
      tinta: '#fff',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776271374/poliwood_bk57q4.png',
    descripcion: 'En mi carrera se nos ocurrió la idea de formar un grupo de Generación Espontánea para hacer cortometrajes y aprender juntos de posproducción. Yo me encargué de la edición de vídeo y la composición/producción de la música en el vídeo de presentación del grupo. Además de salir de actor, claro. Os dejo el enlace junto a otro enlace al making-of donde hablo sobre mi trabajo en ese vídeo.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/tNmXpR__GjA?si=83bDfaKjNmt5wiu3' },
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/dWzIhM_7dnM?si=VWN-nvdlFqtM27_-' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776271374/poliwood_bk57q4.png' },
    ],
  },
  {
    id: 'polizuma',
    titulo: 'Polizuma Seven',
    categoria: 'Cortometraje',
    filtros: ['multimedia'],
    cromo: {
      imagen: 'https://i.ytimg.com/vi/Z2kl_akmnVw/maxresdefault.jpg',
      fondo: '#333',
      color: '#F6B81A',
      tinta: '#2B1500',
      doble: ['ordenador', 'movil'],
    },
    descripcion: 'Segundo proyecto importante de Poliwood en el que participé. Consistió en hacer un tráiler de una versión live action de la serie "Inazuma Eleven". Para este proyecto fui actor a la vez que compositor y productor de la banda sonora. Os dejo por aquí el vídeo de YouTube.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/Z2kl_akmnVw?si=NB2QbrCJBuo6d_PN' },
    ],
  },
  {
    id: 'multi',
    titulo: 'Entrevistas Cómicas',
    categoria: 'Entretenimiento',
    filtros: ['multimedia'],
    cromo: {
      imagen: '/assets/cromos/multi.svg',
      fondo: '#FF9AC0',
      color: '#6B2A22',
      tinta: '#FFE3D0',
    },
    descripcion: 'En la asignatura de Equipos Multimedia grabamos un par de entrevistas en forma de parodia. Yo fui el encargado de editar cada una en una hora. Os dejo los links a YouTube para que os echéis unas risas.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/0P1Mlv1HGK8?si=cy9qkmSfoWIxWRQc', miniatura: 'https://i.ytimg.com/vi/0P1Mlv1HGK8/hqdefault.jpg' },
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/nS29S19faE8?si=ERjeW15j5YbS_V3r' },
    ],
  },
  {
    id: 'pan',
    titulo: 'Desmigados',
    categoria: 'Cortometraje',
    filtros: ['multimedia'],
    cromo: {
      imagen: 'https://i.ytimg.com/vi/CTZcGRI62Wg/maxresdefault.jpg',
      fondo: '#333',
      color: '#F06060',
      tinta: '#240000',
      doble: ['tableta'],
    },
    descripcion: 'Durante el segundo año de Poliwood se decidió hacer un concurso de cortometrajes entre los integrantes del grupo. El corto tenía que estar relacionado con la frase "pan comido" y teníamos que encargarnos del guion, la grabación, la edición, los efectos especiales y la música. En mi equipo actué, ayudé en la edición de vídeo, edité el audio y compuse la banda sonora. Os dejo el corto junto al making of de este mismo.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/CTZcGRI62Wg?si=mi_mh8QsJjmgzp89' },
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/U4dsOK4FMj4?si=AuBit4GiVcKqab7P' },
    ],
  },
  {
    id: 'miedo',
    titulo: 'Huéspedes',
    categoria: 'Cortometraje',
    filtros: ['multimedia'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776439106/huespedes_mmv1aq.png',
      fondo: '#000',
      color: '#4B1A7A',
      tinta: '#F7EBCB',
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776439106/huespedes_mmv1aq.png',
    descripcion: 'Una vez más, yo y mi grupo de cortometrajes nos presentamos al concurso anual de Poliwood. Esta vez con un corto de terror. En esta ocasión estuve involucrado en los roles de Actor, Grabación de audio en escena, Asistencia en edición de vídeo y VFX, Composición y producción musical, Edición de audio y SFX. Además me encargué de hacer el tráiler del cortometraje y editar el Making Of. Os dejo por aquí los enlaces a los tres vídeos.',
    trailer: 'https://www.youtube.com/shorts/Aey8Hkv3CSs',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/gt_CeqRc5MI?si=uRVgd6AVZnPGG7Gn' },
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/NO4hdVpNeJI?si=0DicPI-t4CPM2SgX', miniatura: 'https://i.ytimg.com/vi/NO4hdVpNeJI/sddefault.jpg' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776439106/huespedes_mmv1aq.png' },
    ],
  },
  {
    id: 'design',
    titulo: 'Blender Journey',
    categoria: 'Diseño 2D y 3D',
    filtros: ['diseño'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615549/character_muidv5.png',
      entera: true,
      fondo: '#fff',
      color: '#8A3A12',
      tinta: '#fff',
      doble: ['tableta'],
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615549/character_muidv5.png',
    descripcion: 'Aquí os dejo un Design Book y un vídeo que recopilan todos mis proyectos relacionados con el diseño 2D y 3D de mi carrera.',
    enlaceDemo: 'https://www.canva.com/design/DAFlOJC-_wQ/uus4BnLaFtOLF6_cUZpQ5w/view?utm_content=DAFlOJC-_wQ&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h69125ce4a1',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/hyUuV1ZeT3g?si=boV3AmMgwcggvzEF' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615549/character_muidv5.png' },
    ],
  },
  {
    id: 'wild',
    titulo: 'WildNet',
    categoria: 'Plataforma de Streaming',
    filtros: ['otros', 'diseño', 'multimedia'],
    cromo: {
      imagen: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615548/wildnet_v7qoyg.png',
      entera: true,
      fondo: '#fff',
      color: '#0F6B3A',
      tinta: '#E3FFD8',
      doble: ['movil'],
    },
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615548/wildnet_v7qoyg.png',
    descripcion: 'En cuarto de carrera tuvimos una asignatura sobre Modelos de Negocio y Marketing Digital. Y como proyecto final se nos encargó idear y planificar un modelo de negocio, además de planear una estrategia de Marketing. A mi grupo se nos ocurrió "Wildnet", una plataforma de streaming para ver animales en directo. Os dejo algunos vídeos e información adicional sobre este proyecto.',
    enlaceDemo: 'https://docs.google.com/document/d/10XBjyjKpTGzz99yWz3KaaxzdQ39Sow3SkXuxwPdhZeE/edit?usp=sharing',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/uqA2WJkVTNA?si=p33cVJr40UQD7M6I', miniatura: 'https://i.ytimg.com/vi/uqA2WJkVTNA/sddefault.jpg' },
      { tipo: 'video', url: 'https://res.cloudinary.com/dzjo5zpmz/video/upload/v1776616146/tiktok_wildnet_final_p2yfvz.mp4' },
      { tipo: 'video', url: 'https://res.cloudinary.com/dzjo5zpmz/video/upload/v1776616068/video_web_zfrr4o.mp4' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615548/wildnet_v7qoyg.png' },
    ],
  },
  {
    id: 'iamebas',
    titulo: 'IAmebas',
    categoria: 'Trabajo Final de Máster',
    filtros: ['programacion'],
    cromo: {
      imagen: '/assets/proyectos/iamebas-simulador.webp',
      fondo: '#404040',
      color: '#7CF03C',
      tinta: '#10240A',
      doble: ['ordenador', 'tableta', 'movil'],
    },
    portada: '/assets/proyectos/iamebas-compartir.jpg',
    descripcion: 'Para mi Trabajo Final de Máster quise hacer algo distinto: un "Juego de la Vida" con un ecosistema depredador-presa. Diseñé en Unity un simulador 2D con cuatro especies de amebas (pacíficas, depredadoras, neutrales y virus), cada una con su genética y su comportamiento. Después ejecuté casi 2700 simulaciones y analicé los datos con Data Science y Machine Learning para agruparlas, detectar casos anómalos y encontrar los factores más decisivos. Al compararlas con modelos de población reales, comprobé que reproducían patrones biológicos como el ciclo depredador-presa.',
    enlaceDemo: 'https://docs.google.com/document/d/1kmev50rGICAEDgoGFkCgvlt57rOKktUcTpq9vWQ7nX0/edit?usp=sharing',
    portadaEnGaleria: true,
    galeria: [
      { tipo: 'imagen', url: '/assets/proyectos/iamebas-simulador.webp' },
      { tipo: 'imagen', url: '/assets/proyectos/iamebas-menu.webp' },
      { tipo: 'imagen', url: '/assets/proyectos/iamebas-grupos.webp' },
      { tipo: 'imagen', url: '/assets/proyectos/iamebas-depredador-presa.webp' },
    ],
  },
];
