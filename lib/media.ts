/**
 * Video de presentación (La consultora).
 * - Por defecto: `/presentacion-hd.mp4` (1080p, ~60 MB). No se descarga hasta pulsar play.
 * - La vista previa es `/presentacion-poster.jpg` (~166 KB).
 * - Opcional: `NEXT_PUBLIC_PRESENTACION_VIDEO_URL` apunta a CDN (Cloudflare R2, S3, Bunny, etc.)
 *   para no subir el binario al repo ni al bundle de Vercel.
 */
export const PRESENTACION_VIDEO_SRC =
  process.env.NEXT_PUBLIC_PRESENTACION_VIDEO_URL?.trim() || "/presentacion-hd.mp4";

export const PRESENTACION_POSTER_SRC = "/presentacion-poster.jpg";
