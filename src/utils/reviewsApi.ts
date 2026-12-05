export type ReviewStatus = 'approved' | 'hidden' | 'pending';

export interface ReviewItem {
  id: string;
  name: string;
  websiteUrl?: string;
  title?: string;
  rating: number;
  comment: string;
  toolSlug?: string;
  toolName?: string;
  createdAt: string;
  status?: ReviewStatus;
}

export interface ReviewStats {
  totalCount: number;
  averageRating: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

export const LOCAL_REVIEWS_KEY = 'toolorahub_local_reviews_v1';

export const RATING_LABELS: Record<number, string> = {
  1: '1 out of 5 stars — Poor',
  2: '2 out of 5 stars — Fair',
  3: '3 out of 5 stars — Good',
  4: '4 out of 5 stars — Very Good',
  5: '5 out of 5 stars — Excellent',
};

export function sanitizeClientInput(raw: string): string {
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .trim();
}

export function normalizeOptionalWebsiteUrl(raw: string): {
  valid: boolean;
  value?: string;
  error?: string;
} {
  const cleaned = sanitizeClientInput(raw).replace(/\s+/g, '');
  if (!cleaned) return { valid: true };
  if (cleaned.length > 160) {
    return { valid: false, error: 'Website URL must be 160 characters or fewer.' };
  }
  const withScheme = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const parsed = new URL(withScheme);
    if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || !parsed.hostname.includes('.')) {
      return { valid: false, error: 'Enter a valid website URL starting with https:// or http://.' };
    }
    return { valid: true, value: parsed.toString() };
  } catch {
    return { valid: false, error: 'Enter a valid website URL (for example, https://example.com).' };
  }
}

export function computeLocalStats(items: ReviewItem[]): ReviewStats {
  const approved = items.filter((r) => (r.status ?? 'approved') === 'approved');
  const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const item of approved) {
    const star = Math.min(5, Math.max(1, Math.round(item.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[star] += 1;
    sum += star;
  }
  return {
    totalCount: approved.length,
    averageRating: approved.length > 0 ? Number((sum / approved.length).toFixed(2)) : 0,
    distribution,
  };
}

export function readLocalReviews(): ReviewItem[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (r): r is ReviewItem =>
          typeof r === 'object' &&
          r !== null &&
          typeof r.id === 'string' &&
          typeof r.name === 'string' &&
          (typeof r.websiteUrl === 'undefined' || typeof r.websiteUrl === 'string') &&
          (typeof r.title === 'undefined' || typeof r.title === 'string') &&
          typeof r.rating === 'number' &&
          typeof r.comment === 'string' &&
          typeof r.createdAt === 'string'
      )
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch {
    return [];
  }
}

export function writeLocalReviews(items: ReviewItem[]): void {
  try {
    window.localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota failures cleanly
  }
}

export function formatReviewDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recently';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export interface ReviewsFetchResult {
  reviews: ReviewItem[];
  stats: ReviewStats;
  storageMode: 'server' | 'local';
  adminConfigured: boolean;
}

export function isStaticHostingEnvironment(): boolean {
  if (import.meta.env.VITE_STATIC_HOST === 'true') return true;
  if (typeof window !== 'undefined') {
    const host = window.location.hostname.toLowerCase();
    if (
      host.endsWith('github.io') ||
      host === 'www.toolorhub.online' ||
      host === 'toolorhub.online' ||
      window.location.protocol === 'file:'
    ) {
      return true;
    }
  }
  return false;
}

export async function fetchReviewsFromSource(options?: {
  toolSlug?: string;
  adminToken?: string | null;
}): Promise<ReviewsFetchResult> {
  const toolSlug = options?.toolSlug;
  const token = options?.adminToken ?? null;

  if (isStaticHostingEnvironment()) {
    const allLocal = readLocalReviews();
    const scopedLocal = toolSlug
      ? allLocal.filter((r) => r.toolSlug === toolSlug)
      : allLocal;
    const approvedLocal = scopedLocal.filter((r) => (r.status ?? 'approved') === 'approved');
    return {
      reviews: approvedLocal,
      stats: computeLocalStats(scopedLocal),
      storageMode: 'local',
      adminConfigured: false,
    };
  }

  try {
    const params = new URLSearchParams();
    if (token) params.set('includeHidden', '1');
    if (toolSlug) params.set('toolSlug', toolSlug);
    const queryStr = params.toString();
    const endpoint = queryStr ? `/api/reviews?${queryStr}` : '/api/reviews';

    const res = await fetch(endpoint, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    const contentType = res.headers.get('content-type') ?? '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Server reviews endpoint unavailable');
    }
    const data = (await res.json()) as {
      ok?: boolean;
      reviews?: ReviewItem[];
      stats?: ReviewStats;
      adminConfigured?: boolean;
    };
    if (!data.ok || !Array.isArray(data.reviews) || !data.stats) {
      throw new Error('Unexpected payload');
    }
    return {
      reviews: data.reviews,
      stats: data.stats,
      storageMode: 'server',
      adminConfigured: Boolean(data.adminConfigured),
    };
  } catch {
    const allLocal = readLocalReviews();
    const scopedLocal = toolSlug
      ? allLocal.filter((r) => r.toolSlug === toolSlug)
      : allLocal;
    const approvedLocal = scopedLocal.filter((r) => (r.status ?? 'approved') === 'approved');
    return {
      reviews: approvedLocal,
      stats: computeLocalStats(scopedLocal),
      storageMode: 'local',
      adminConfigured: false,
    };
  }
}
