/**
 * Resolves a public asset path cleanly across both local root (`/`)
 * and subpath deployments like GitHub Pages (`/LUMA/`).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
