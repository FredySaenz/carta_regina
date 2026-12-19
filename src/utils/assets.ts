/**
 * Resuelve rutas de archivos en /public/ respetando el base path configurado
 * (por ejemplo "/" en local o "/carta_regina/" en GitHub Pages).
 */
export function resolvePublicPath(path: string): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}
