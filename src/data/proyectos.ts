// Todos los proyectos del portafolio, en el orden en que se muestran.
// Para añadir uno, copia un bloque y cambia sus datos: la tarjeta de /proyectos
// y su página /proyecto/<id> se generan solas.

export type Filtro = 'programacion' | 'multimedia' | 'diseño' | 'otros';

export interface Media {
  tipo: 'imagen' | 'video' | 'youtube';
  url: string;
}

export interface Proyecto {
  /** Dirección de la página: /proyecto/<id> */
  id: string;
  titulo: string;
  /** Texto pequeño que aparece sobre el título en la página del proyecto */
  categoria: string;
  /** Botones de filtro en los que aparece la tarjeta */
  filtros: Filtro[];
  /** Icono de la tarjeta: nombre de Font Awesome, por ejemplo 'fa-cube' */
  icono: string;
  /** Imagen propia que sale al compartir el enlace; si falta, se usa la general */
  portada?: string;
  descripcion: string;
  /** Los botones de enlace solo aparecen si se indican */
  enlaceRepo?: string;
  enlaceDemo?: string;
  trailer?: string;
  /** Si está vacía, la página no muestra la sección "Galería" */
  galeria: Media[];
}

export const proyectos: Proyecto[] = [
  {
    id: 'jumper',
    titulo: 'Jumper',
    categoria: 'Aplicación Multi-funcional',
    filtros: ['programacion', 'multimedia'],
    icono: 'fa-person-running',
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
    icono: 'fa-chess-rook',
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
    icono: 'fa-hand-pointer',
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
    icono: 'fa-vr-cardboard',
    descripcion: 'En una asignatura de Realidad Virtual se nos encargó montar un entorno de Unity con funcionalidades personalizadas para ser usado con unas gafas de RV. Mis compañeros y yo optamos por un parque en el que tu personaje alimenta a las palomas con pan. Nos encargamos de diseñar algunos modelos 3D y de programar el entorno. Además incorporamos una animación hecha con Motion Capture en un laboratorio de nuestra facultad.',
    enlaceRepo: 'https://github.com/dcabmar/VR_Pidgeon_Feeding/tree/main',
    galeria: [],
  },
  {
    id: 'FR',
    titulo: 'Reconocimiento Facial',
    categoria: 'Aplicación de IA',
    filtros: ['programacion'],
    icono: 'fa-user-check',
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
    icono: 'fa-microphone-lines',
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
    icono: 'fa-shield-halved',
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
    icono: 'fa-tower-broadcast',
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
    icono: 'fa-cubes',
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
    icono: 'fa-music',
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
    icono: 'fa-hand-holding-dollar',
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
    icono: 'fa-wave-square',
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
    icono: 'fa-hat-wizard',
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
    icono: 'fa-clapperboard',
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
    icono: 'fa-futbol',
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
    icono: 'fa-face-laugh-squint',
    descripcion: 'En la asignatura de Equipos Multimedia grabamos un par de entrevistas en forma de parodia. Yo fui el encargado de editar cada una en una hora. Os dejo los links a YouTube para que os echéis unas risas.',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/0P1Mlv1HGK8?si=cy9qkmSfoWIxWRQc' },
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/nS29S19faE8?si=ERjeW15j5YbS_V3r' },
    ],
  },
  {
    id: 'pan',
    titulo: 'Desmigados',
    categoria: 'Cortometraje',
    filtros: ['multimedia'],
    icono: 'fa-bread-slice',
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
    icono: 'fa-door-open',
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776439106/huespedes_mmv1aq.png',
    descripcion: 'Una vez más, yo y mi grupo de cortometrajes nos presentamos al concurso anual de Poliwood. Esta vez con un corto de terror. En esta ocasión estuve involucrado en los roles de Actor, Grabación de audio en escena, Asistencia en edición de vídeo y VFX, Composición y producción musical, Edición de audio y SFX. Además me encargué de hacer el tráiler del cortometraje y editar el Making Of. Os dejo por aquí los enlaces a los tres vídeos.',
    trailer: 'https://www.youtube.com/shorts/Aey8Hkv3CSs',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/gt_CeqRc5MI?si=uRVgd6AVZnPGG7Gn' },
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/NO4hdVpNeJI?si=0DicPI-t4CPM2SgX' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776439106/huespedes_mmv1aq.png' },
    ],
  },
  {
    id: 'design',
    titulo: 'Blender Journey',
    categoria: 'Diseño 2D y 3D',
    filtros: ['diseño'],
    icono: 'fa-cube',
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
    icono: 'fa-paw',
    portada: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615548/wildnet_v7qoyg.png',
    descripcion: 'En cuarto de carrera tuvimos una asignatura sobre Modelos de Negocio y Marketing Digital. Y como proyecto final se nos encargó idear y planificar un modelo de negocio, además de planear una estrategia de Marketing. A mi grupo se nos ocurrió "Wildnet", una plataforma de streaming para ver animales en directo. Os dejo algunos vídeos e información adicional sobre este proyecto.',
    enlaceDemo: 'https://docs.google.com/document/d/10XBjyjKpTGzz99yWz3KaaxzdQ39Sow3SkXuxwPdhZeE/edit?usp=sharing',
    galeria: [
      { tipo: 'youtube', url: 'https://www.youtube.com/embed/uqA2WJkVTNA?si=p33cVJr40UQD7M6I' },
      { tipo: 'video', url: 'https://res.cloudinary.com/dzjo5zpmz/video/upload/v1776616146/tiktok_wildnet_final_p2yfvz.mp4' },
      { tipo: 'video', url: 'https://res.cloudinary.com/dzjo5zpmz/video/upload/v1776616068/video_web_zfrr4o.mp4' },
      { tipo: 'imagen', url: 'https://res.cloudinary.com/dzjo5zpmz/image/upload/v1776615548/wildnet_v7qoyg.png' },
    ],
  },
];
