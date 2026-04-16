const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

export function resolvePreviewUrl(previewUrl?: string | null): string {
  if (!previewUrl) {
    return '';
  }

  const trimmed = previewUrl.trim();
  if (!trimmed) {
    return '';
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const base = API_BASE.replace(/\/+$/, '');
  const path = trimmed.replace(/^\/+/, '');
  const url = `${base}/${path}`;

  if (typeof window === 'undefined') {
    return url;
  }

  const token = window.localStorage.getItem('carsoo_admin_token');
  if (!token) {
    return url;
  }

  if (!/^api\/admin\/assets\/\d+\/preview(?:\?.*)?$/i.test(path)) {
    return url;
  }

  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}token=${encodeURIComponent(token)}`;
}
