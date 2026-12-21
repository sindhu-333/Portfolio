/**
 * Resolves public/ asset paths using Vite's configured BASE_URL so assets load
 * cleanly on localhost, GitHub Pages (/Portfolio/), Vercel, and Netlify.
 */
export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
