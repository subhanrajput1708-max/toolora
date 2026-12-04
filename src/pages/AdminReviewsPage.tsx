import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, EyeOff, Lock, Shield, Trash2 } from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  fetchReviewsFromSource,
  formatReviewDate,
  type ReviewItem,
  type ReviewStatus,
} from '../utils/reviewsApi';
import { StarRow } from '../components/StarRow';

type StatusFilter = 'all' | ReviewStatus;

export function AdminReviewsPage() {
  usePageMeta({
    title: 'Review Moderation | TooloraHub',
    description: 'Restricted moderation interface for TooloraHub visitor reviews.',
    path: '/admin/reviews/',
    robots: 'noindex, nofollow',
  });

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [storageMode, setStorageMode] = useState<'loading' | 'server' | 'local'>('loading');
  const [adminConfigured, setAdminConfigured] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [passcode, setPasscode] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('pending');

  const loadModerationData = useCallback(async (token: string | null) => {
    const res = await fetchReviewsFromSource({ adminToken: token });
    setReviews(res.reviews);
    setAdminConfigured(res.adminConfigured);
    setStorageMode(res.storageMode);
  }, []);

  useEffect(() => {
    void loadModerationData(adminToken);
  }, [loadModerationData, adminToken]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!passcode.trim()) {
      setError('Enter the admin passcode.');
      return;
    }
    setBusy(true);
    try {
      const endpoint = adminConfigured ? '/api/reviews/admin/login' : '/api/reviews/admin/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; token?: string };
      if (!res.ok || !data.ok || !data.token) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      setAdminToken(data.token);
      setAdminConfigured(true);
      setPasscode('');
      setMessage('Moderation session unlocked.');
      await loadModerationData(data.token);
    } catch {
      setError('Unable to reach the moderation API.');
    } finally {
      setBusy(false);
    }
  };

  const handleStatusUpdate = async (id: string, nextStatus: 'approved' | 'hidden') => {
    if (!adminToken) return;
    setError('');
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) {
        setError('Could not update review status.');
        return;
      }
      await loadModerationData(adminToken);
    } catch {
      setError('Network error updating review status.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!adminToken) return;
    setError('');
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) {
        setError('Could not delete review.');
        return;
      }
      await loadModerationData(adminToken);
    } catch {
      setError('Network error deleting review.');
    }
  };

  const counts = useMemo(() => {
    const c = { all: reviews.length, pending: 0, approved: 0, hidden: 0 };
    for (const r of reviews) {
      const st = r.status ?? 'approved';
      c[st] += 1;
    }
    return c;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    if (filter === 'all') return reviews;
    return reviews.filter((r) => (r.status ?? 'approved') === filter);
  }, [reviews, filter]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <Breadcrumbs items={[{ label: 'Reviews', to: '/reviews/' }, { label: 'Moderation' }]} />

      <div className="bg-white rounded-2xl border border-[#DCE5F0] p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#09696C]">
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>Admin Moderation Route (noindex)</span>
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#12345A]">
              Review Moderation Console
            </h1>
            <p className="text-sm text-[#4B617D]">
              Approve pending visitor reviews, hide unwanted entries, or permanently remove spam.
            </p>
          </div>

          <Link
            to="/reviews/"
            className="h-10 px-4 rounded-lg border border-[#C8D7E8] bg-[#FAFBFD] inline-flex items-center text-xs sm:text-sm font-semibold text-[#12345A] hover:border-[#16C6C9]"
          >
            Back to Public Reviews
          </Link>
        </div>

        {storageMode === 'loading' ? (
          <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-6 text-sm text-[#5B708B]">
            Checking moderation API availability...
          </div>
        ) : storageMode === 'local' ? (
          <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-6 space-y-2 text-sm text-[#39506B]">
            <p className="font-display font-semibold text-[#12345A]">
              Static Hosting Mode Detected
            </p>
            <p>
              Server-side review moderation is unavailable on static-only hosting because no Node API server is running at <code className="font-mono text-xs">/api/reviews</code>. Run the TooloraHub Express server (<code className="font-mono text-xs">npm start</code>) with <code className="font-mono text-xs">REVIEWS_ADMIN_PASSCODE</code> configured to moderate shared server reviews here.
            </p>
          </div>
        ) : !adminToken ? (
          <form
            onSubmit={handleAuth}
            className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-6 space-y-4 max-w-md"
          >
            <div>
              <label
                htmlFor="admin-moderation-passcode"
                className="block text-sm font-semibold text-[#12345A] mb-1.5"
              >
                {adminConfigured
                  ? 'Enter Admin Passcode'
                  : 'Initial Setup: Set Moderation Passcode (8+ chars)'}
              </label>
              <input
                id="admin-moderation-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Passcode"
                className="w-full h-11 px-3.5 rounded-lg border border-[#D4E0EE] bg-white text-sm text-[#10243E] focus:outline-none focus:border-[#16C6C9]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs sm:text-sm text-[#991B1B]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="h-10 px-5 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] disabled:opacity-60"
            >
              {busy ? 'Verifying...' : adminConfigured ? 'Unlock Moderation' : 'Save & Unlock'}
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] px-4 py-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#12345A]">
                <Lock className="w-4 h-4 text-[#09696C]" aria-hidden="true" />
                <span>{message || 'Moderation unlocked in current memory session.'}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAdminToken(null);
                  setMessage('');
                  setError('');
                }}
                className="px-3 py-1.5 rounded-lg border border-[#C8D7E8] bg-white text-xs font-semibold text-[#12345A] hover:border-[#16C6C9]"
              >
                Lock Session
              </button>
            </div>

            {error && (
              <p role="alert" className="text-sm text-[#991B1B]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
              {(
                [
                  { id: 'pending', label: `Pending (${counts.pending})` },
                  { id: 'approved', label: `Approved (${counts.approved})` },
                  { id: 'hidden', label: `Hidden (${counts.hidden})` },
                  { id: 'all', label: `All (${counts.all})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    filter === tab.id
                      ? 'bg-[#12345A] text-white'
                      : 'bg-white border border-[#DCE5F0] text-[#39506B] hover:border-[#16C6C9]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filteredReviews.length === 0 ? (
              <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-8 text-center text-sm text-[#5B708B]">
                No reviews in this status queue.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredReviews.map((item) => {
                  const st = item.status ?? 'approved';
                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-display font-semibold text-[#12345A]">
                            {item.name}
                          </span>
                          <span aria-hidden="true" className="text-[#506580]">
                            ·
                          </span>
                          <time dateTime={item.createdAt} className="text-xs text-[#5B708B] tabular-nums">
                            {formatReviewDate(item.createdAt)}
                          </time>
                          {item.toolSlug && item.toolName && (
                            <>
                              <span aria-hidden="true" className="text-[#506580]">
                                ·
                              </span>
                              <Link
                                to={`/tools/${item.toolSlug}/`}
                                className="text-xs font-medium text-[#09696C] underline underline-offset-2"
                              >
                                {item.toolName}
                              </Link>
                            </>
                          )}
                          <span aria-hidden="true" className="text-[#506580]">
                            ·
                          </span>
                          <span
                            className={`text-xs font-semibold uppercase ${
                              st === 'approved'
                                ? 'text-[#065F46]'
                                : st === 'pending'
                                  ? 'text-[#B45309]'
                                  : 'text-[#991B1B]'
                            }`}
                          >
                            {st}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <StarRow rating={item.rating} size="sm" />
                          <span className="text-xs font-semibold text-[#12345A] tabular-nums">
                            {item.rating}/5
                          </span>
                        </div>
                      </div>

                      {item.title && (
                        <h2 className="font-display font-semibold text-base text-[#12345A]">
                          {item.title}
                        </h2>
                      )}
                      <p className="text-sm text-[#39506B] whitespace-pre-line break-words">
                        {item.comment}
                      </p>

                      <div className="pt-2.5 border-t border-[#E6EEF7] flex flex-wrap items-center gap-3 text-xs">
                        {st !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => handleStatusUpdate(item.id, 'approved')}
                            className="inline-flex items-center gap-1 font-semibold text-[#065F46] hover:underline"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Approve</span>
                          </button>
                        )}
                        {st !== 'hidden' && (
                          <button
                            type="button"
                            onClick={() => handleStatusUpdate(item.id, 'hidden')}
                            className="inline-flex items-center gap-1 font-semibold text-[#12345A] hover:underline"
                          >
                            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Hide</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="inline-flex items-center gap-1 font-semibold text-[#991B1B] hover:underline"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
