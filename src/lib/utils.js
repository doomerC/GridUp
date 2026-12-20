export function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function timeAgo(input) {
  const then = new Date(input).getTime();
  if (Number.isNaN(then)) return '';
  const seconds = Math.max(1, Math.floor((Date.now() - then) / 1000));
  if (seconds < 60) return 'now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks}w`;
  return new Date(then).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function formatCount(n) {
  const value = Number(n) || 0;
  if (value >= 1000000) return `${(value / 1000000).toFixed(1).replace('.0', '')}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace('.0', '')}K`;
  return String(value);
}

export function formatNumber(n) {
  return new Intl.NumberFormat('en-US').format(Number(n) || 0);
}

export function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-3)}`;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export async function shareContent({ title, text, url }) {
  const absolute = url || (typeof window !== 'undefined' ? window.location.href : '');
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({ title, text, url: absolute });
      return 'shared';
    } catch (err) {
      if (err && err.name === 'AbortError') return 'cancelled';
    }
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(absolute);
      return 'copied';
    } catch {
      /* fall through */
    }
  }
  return 'failed';
}

export const MEDIA_PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7F2E8"/><stop offset="1" stop-color="#D5EAC0"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="290" font-family="sans-serif" font-size="20" fill="#164B40" text-anchor="middle">Uploaded media is available in this session</text><text x="400" y="320" font-family="sans-serif" font-size="14" fill="#5C7A6F" text-anchor="middle">Connect Supabase Storage to keep it across reloads</text></svg>`
  );
