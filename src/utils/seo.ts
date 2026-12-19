import type { Proyecto } from '../data/proyectos';

/** Recorta un texto sin partir palabras, para la descripción de Google y redes */
export function resumen(texto: string, max = 155): string {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max).replace(/\s+\S*$/, '');
  return corte.replace(/[\s,;:.]+$/, '') + '…';
}

/** Portada en formato 1200x630 para compartir. Solo para imágenes propias (Cloudinary o public) */
export function imagenCompartir(proyecto: Proyecto): string | undefined {
  if (proyecto.portada?.startsWith('/assets/')) return proyecto.portada;
  if (!proyecto.portada?.startsWith('https://res.cloudinary.com/dzjo5zpmz/')) return undefined;
  const fondo = proyecto.cromo.color.slice(1);
  return proyecto.portada.replace('/upload/', `/upload/c_pad,w_1200,h_630,b_rgb:${fondo},f_jpg,q_auto/`);
}
