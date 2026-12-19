const CLOUDINARY = 'https://res.cloudinary.com/dzjo5zpmz/image/upload/';

/** Pide a Cloudinary la imagen reducida y en el formato más ligero; el resto de imágenes no cambia */
export function reducida(url: string, ancho: number): string {
  if (!url.startsWith(CLOUDINARY)) return url;
  return url.replace('/upload/', `/upload/c_limit,w_${ancho},f_auto,q_auto/`);
}

/** Código del vídeo a partir de su dirección de inserción de YouTube */
export function idYoutube(url: string): string {
  return url.match(/embed\/([^?/]+)/)?.[1] ?? '';
}
