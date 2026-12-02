import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Shield,
  Star,
  Trash2,
} from 'lucide-react';
import {
  RATING_LABELS,
  computeLocalStats,
  fetchReviewsFromSource,
  formatReviewDate,
  readLocalReviews,
  sanitizeClientInput,
  writeLocalReviews,
  type ReviewItem,
  type ReviewStats,
} from '../utils/reviewsApi';

type SortOption = 'newest' | 'highest' | 'lowest';

interface ReviewsSectionProps {
  toolSlug?: string;
  toolName?: string;
  embedded?: boolean;
  isDedicatedPage?: boolean;
  autoFocusForm?: boolean;
}

const REVIEWS_PER_PAGE = 6;

export function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  const rounded = Math.round(rating);
  return (
    <div className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${cls} ${
            star <= rounded
              ? 'fill-[#F59E0B] text-[#F59E0B]'
              : 'fill-transparent text-[#CBD7E6]'
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection({
  toolSlug,
  toolName,
  embedded = false,
  isDedicatedPage = false,
  autoFocusForm = false,
}: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    totalCount: 0,
    averageRating: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  const [storageMode, setStorageMode] = useState<'loading' | 'server' | 'local'>('loading');
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PER_PAGE);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Review form state
  const [name, setName] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Optional Admin Moderation state (token kept strictly in React memory)
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminConfigured, setAdminConfigured] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminBusy, setAdminBusy] = useState(false);
  const [adminMessage, setAdminMessage] = useState('');

  const loadReviews = useCallback(
    async (token: string | null = null) => {
      const result = await fetchReviewsFromSource({ toolSlug, adminToken: token });
      setReviews(result.reviews);
      setStats(result.stats);
      setAdminConfigured(result.adminConfigured);
      setStorageMode(result.storageMode);
    },
    [toolSlug]
  );

  useEffect(() => {
    setVisibleCount(REVIEWS_PER_PAGE);
    setFormError('');
    setFormSuccess('');
    void loadReviews(adminToken);
  }, [loadReviews, adminToken]);

  useEffect(() => {
    if (!autoFocusForm) return;
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: false });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [autoFocusForm]);

  const sortedReviews = useMemo(() => {
    const list = [...reviews];
    if (sortBy === 'highest') {
      return list.sort((a, b) => {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    }
    if (sortBy === 'lowest') {
      return list.sort((a, b) => {
        if (a.rating !== b.rating) return a.rating - b.rating;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    }
    return list.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [reviews, sortBy]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (honeypot.trim().length > 0) {
      setFormError('Unable to submit review.');
      return;
    }

    const cleanName = sanitizeClientInput(name).replace(/\s+/g, ' ');
    const cleanComment = sanitizeClientInput(comment);

    if (cleanName.length < 2 || cleanName.length > 60) {
      setFormError('Please enter your name or nickname (2–60 characters).');
      return;
    }
    if (/https?:\/\/|www\./i.test(cleanName)) {
      setFormError('Please enter a name without website URLs.');
      return;
    }
    if (rating < 1 || rating > 5) {
      setFormError('Please select a star rating from 1 to 5.');
      return;
    }
    if (cleanComment.length < 10 || cleanComment.length > 1000) {
      setFormError('Please write feedback between 10 and 1,000 characters.');
      return;
    }

    setSubmitting(true);

    if (storageMode === 'local') {
      const localItems = readLocalReviews();
      const duplicate = localItems.some(
        (r) =>
          r.name.toLowerCase() === cleanName.toLowerCase() &&
          (r.toolSlug ?? '') === (toolSlug ?? '') &&
          r.comment.toLowerCase() === cleanComment.toLowerCase()
      );
      if (duplicate) {
        setFormError('You already submitted this exact review in this browser.');
        setSubmitting(false);
        return;
      }

      const nextItem: ReviewItem = {
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `rev-${Date.now()}`,
        name: cleanName,
        rating,
        comment: cleanComment,
        ...(toolSlug ? { toolSlug } : {}),
        ...(toolName ? { toolName } : {}),
        createdAt: new Date().toISOString(),
        status: 'approved',
      };
      const updatedAll = [nextItem, ...localItems];
      writeLocalReviews(updatedAll);
      const scoped = toolSlug
        ? updatedAll.filter((r) => r.toolSlug === toolSlug)
        : updatedAll;
      setReviews(scoped.filter((r) => (r.status ?? 'approved') === 'approved'));
      setStats(computeLocalStats(scoped));
      setName('');
      setRating(0);
      setComment('');
      setFormSuccess('Thank you! Your review has been saved in this browser.');
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          rating,
          comment: cleanComment,
          ...(toolSlug ? { toolSlug } : {}),
          ...(toolName ? { toolName } : {}),
          website: honeypot,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        pendingApproval?: boolean;
        review?: ReviewItem;
        stats?: ReviewStats;
      };
      if (!res.ok || !data.ok) {
        setFormError(data.error || 'Could not submit your review right now.');
        return;
      }

      await loadReviews(adminToken);
      setName('');
      setRating(0);
      setComment('');
      setFormSuccess(
        data.pendingApproval
          ? 'Thank you! Your review has been received and will appear once approved by a moderator.'
          : 'Thank you! Your review has been published.'
      );
    } catch {
      setFormError('Network error while submitting your review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminMessage('');
    if (!adminPasscode.trim()) {
      setAdminMessage('Please enter an admin passcode.');
      return;
    }
    setAdminBusy(true);
    try {
      const endpoint = adminConfigured ? '/api/reviews/admin/login' : '/api/reviews/admin/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: adminPasscode.trim() }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; token?: string };
      if (!res.ok || !data.ok || !data.token) {
        setAdminMessage(data.error || 'Authentication failed.');
        return;
      }
      setAdminToken(data.token);
      setAdminConfigured(true);
      setAdminPasscode('');
      setAdminMessage('Moderation mode active.');
      await loadReviews(data.token);
    } catch {
      setAdminMessage('Unable to reach moderation service.');
    } finally {
      setAdminBusy(false);
    }
  };

  const handleUpdateStatus = async (item: ReviewItem, nextStatus: 'approved' | 'hidden') => {
    if (!adminToken) return;
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(item.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        await loadReviews(adminToken);
      }
    } catch {
      setAdminMessage('Could not update review status.');
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (storageMode === 'local') {
      const updatedAll = readLocalReviews().filter((r) => r.id !== id);
      writeLocalReviews(updatedAll);
      const scoped = toolSlug
        ? updatedAll.filter((r) => r.toolSlug === toolSlug)
        : updatedAll;
      setReviews(scoped.filter((r) => (r.status ?? 'approved') === 'approved'));
      setStats(computeLocalStats(scoped));
      return;
    }
    if (!adminToken) return;
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        await loadReviews(adminToken);
      }
    } catch {
      setAdminMessage('Could not delete review.');
    }
  };

  const visibleReviews = useMemo(
    () => sortedReviews.slice(0, visibleCount),
    [sortedReviews, visibleCount]
  );
  const remainingCount = Math.max(0, sortedReviews.length - visibleCount);
  const activeStarPreview = hoverRating || rating;

  const headingTitle = toolName
    ? `${toolName} Reviews & Ratings`
    : 'Reviews & Ratings';
  const headingSubtitle = toolName
    ? `Rate the ${toolName} and share honest feedback after trying it.`
    : 'Share your genuine experience with TooloraHub’s free online tools and explore authentic feedback from other visitors.';

  const headingId = toolSlug ? `reviews-heading-${toolSlug}` : 'reviews-ratings-heading';

  const innerContent = (
    <>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          {isDedicatedPage ? (
            <h1 id={headingId} className="font-display font-bold text-3xl sm:text-4xl text-[#12345A]">
              {headingTitle}
            </h1>
          ) : (
            <h2 id={headingId} className="font-display font-bold text-2xl sm:text-3xl text-[#12345A]">
              {headingTitle}
            </h2>
          )}
          <p className="mt-2 text-sm sm:text-base text-[#4B617D] max-w-2xl leading-relaxed">
            {headingSubtitle}
          </p>
        </div>

        {storageMode === 'server' && (
          <button
            type="button"
            onClick={() => setShowAdminPanel((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B708B] hover:text-[#12345A] self-start sm:self-auto shrink-0"
          >
            <Shield className="w-3.5 h-3.5 text-[#0FA7AA]" aria-hidden="true" />
            <span>{showAdminPanel ? 'Hide Moderation' : 'Manage Reviews'}</span>
          </button>
        )}
      </div>

      {/* Optional Admin Moderation Drawer */}
      {showAdminPanel && storageMode === 'server' && (
        <div className="mb-8 rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-5">
          {!adminToken ? (
            <form onSubmit={handleAdminAuth} className="flex flex-col sm:flex-row sm:items-end gap-3">
              <div className="flex-1">
                <label
                  htmlFor={`admin-pass-${toolSlug ?? 'page'}`}
                  className="block text-xs font-semibold text-[#12345A] mb-1"
                >
                  {adminConfigured
                    ? 'Admin Passcode (to approve, hide, or delete reviews)'
                    : 'First-Run Admin Setup: Choose a Moderation Passcode (min 8 chars)'}
                </label>
                <input
                  id={`admin-pass-${toolSlug ?? 'page'}`}
                  type="password"
                  value={adminPasscode}
                  onChange={(e) => setAdminPasscode(e.target.value)}
                  placeholder={adminConfigured ? 'Enter admin passcode' : 'Create admin passcode'}
                  className="w-full h-10 px-3 rounded-lg border border-[#D4E0EE] bg-white text-sm text-[#10243E] focus:outline-none focus:border-[#16C6C9]"
                />
              </div>
              <button
                type="submit"
                disabled={adminBusy}
                className="h-10 px-4 rounded-lg bg-[#12345A] text-white text-xs sm:text-sm font-semibold hover:bg-[#1A4678] disabled:opacity-60 whitespace-nowrap"
              >
                {adminBusy ? 'Checking...' : adminConfigured ? 'Unlock Moderation' : 'Save & Unlock'}
              </button>
              {adminMessage && (
                <p className="text-xs text-[#991B1B] sm:self-center">{adminMessage}</p>
              )}
            </form>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#12345A] font-medium">
                <Lock className="w-4 h-4 text-[#0C8588]" aria-hidden="true" />
                <span>Moderation active — you can approve, hide, or delete reviews below.</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAdminToken(null);
                  setAdminMessage('');
                  void loadReviews(null);
                }}
                className="px-3 py-1.5 rounded-lg border border-[#C8D7E8] bg-white text-xs font-semibold text-[#12345A] hover:border-[#16C6C9]"
              >
                Lock Moderation
              </button>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Summary + Review Submission Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#5B708B]">
                  {toolName ? `${toolName} Rating` : 'Average Overall Rating'}
                </div>
                {stats.totalCount > 0 ? (
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-3xl text-[#12345A] tabular-nums">
                      {stats.averageRating.toFixed(1)}
                    </span>
                    <span className="text-sm text-[#5B708B] tabular-nums">/ 5.0</span>
                  </div>
                ) : (
                  <div className="mt-1 font-display font-semibold text-xl text-[#12345A]">
                    No ratings yet
                  </div>
                )}
              </div>

              <div className="text-right">
                <StarRow rating={stats.averageRating} size="md" />
                <p className="mt-1 text-xs font-medium text-[#4B617D] tabular-nums">
                  {stats.totalCount} {stats.totalCount === 1 ? 'genuine review' : 'genuine reviews'}
                </p>
              </div>
            </div>

            {stats.totalCount > 0 && (
              <div className="mt-5 pt-4 border-t border-[#E6EEF7] space-y-1.5">
                {([5, 4, 3, 2, 1] as const).map((star) => {
                  const count = stats.distribution[star] ?? 0;
                  const pct = stats.totalCount > 0 ? Math.round((count / stats.totalCount) * 100) : 0;
                  return (
                    <div key={star} className="flex items-center gap-2.5 text-xs">
                      <span className="w-7 text-[#4B617D] font-medium tabular-nums">{star} ★</span>
                      <div className="flex-1 h-2 rounded-full bg-[#E6EEF7] overflow-hidden">
                        <div
                          className="h-full bg-[#16C6C9] rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-[#5B708B] tabular-nums">{count}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <form
            id="write-review"
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#DCE5F0] bg-white p-6 space-y-4 scroll-mt-24"
          >
            <h2 className="font-display font-semibold text-lg text-[#12345A]">
              Write a Review
            </h2>

            {/* Honeypot field for spam bots */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor={`review-website-${toolSlug ?? 'page'}`}>Website</label>
              <input
                id={`review-website-${toolSlug ?? 'page'}`}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor={`review-name-${toolSlug ?? 'page'}`}
                className="block text-sm font-medium text-[#12345A] mb-1.5"
              >
                Your Name <span className="text-[#C83E3B]">*</span>
              </label>
              <input
                ref={nameInputRef}
                id={`review-name-${toolSlug ?? 'page'}`}
                type="text"
                maxLength={60}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name or nickname"
                className="w-full h-11 px-3.5 rounded-lg border border-[#D4E0EE] bg-[#FAFBFD] text-sm text-[#10243E] placeholder:text-[#6B809A] focus:bg-white focus:outline-none focus:border-[#16C6C9] focus:ring-2 focus:ring-[#16C6C9]/30"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[#12345A] mb-1.5">
                Star Rating <span className="text-[#C83E3B]">*</span>
              </span>
              <div
                role="radiogroup"
                aria-label="Star rating from 1 to 5"
                className="flex items-center gap-1.5"
                onMouseLeave={() => setHoverRating(0)}
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= activeStarPreview;
                  const isSelected = rating === star;
                  return (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onClick={() => setRating(star)}
                      className={`w-10 h-10 rounded-lg border inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C6C9] ${
                        active
                          ? 'border-[#F59E0B]/50 bg-[#FFFBEB]'
                          : 'border-[#DCE5F0] bg-[#FAFBFD] hover:border-[#C8D7E8]'
                      }`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          active
                            ? 'fill-[#F59E0B] text-[#F59E0B]'
                            : 'fill-transparent text-[#94A8C0]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 text-xs text-[#5B708B]">
                {rating > 0 ? RATING_LABELS[rating] : 'Click a star to select your rating'}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor={`review-comment-${toolSlug ?? 'page'}`}
                  className="block text-sm font-medium text-[#12345A]"
                >
                  Review Message <span className="text-[#C83E3B]">*</span>
                </label>
                <span className="text-xs text-[#5B708B] tabular-nums">
                  {comment.trim().length}/1000
                </span>
              </div>
              <textarea
                id={`review-comment-${toolSlug ?? 'page'}`}
                rows={4}
                maxLength={1000}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  toolName
                    ? `Share how the ${toolName} worked for you...`
                    : 'Share which tools you used and how TooloraHub helped...'
                }
                className="w-full p-3.5 rounded-lg border border-[#D4E0EE] bg-[#FAFBFD] text-sm text-[#10243E] placeholder:text-[#6B809A] focus:bg-white focus:outline-none focus:border-[#16C6C9] focus:ring-2 focus:ring-[#16C6C9]/30"
              />
            </div>

            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs sm:text-sm text-[#991B1B]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            {formSuccess && (
              <div
                role="status"
                className="flex items-start gap-2 p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-xs sm:text-sm text-[#065F46]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#059669]" aria-hidden="true" />
                <span>{formSuccess}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 px-5 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C6C9]"
            >
              {submitting ? 'Submitting Review...' : 'Submit Review'}
            </button>

            {storageMode === 'local' && (
              <p className="text-xs text-[#5B708B] leading-relaxed">
                Note: On static hosting without a review database server, reviews you submit are saved locally in this browser and are not shared across devices.
              </p>
            )}
          </form>
        </div>

        {/* Right Column: Sort Bar + Submitted Reviews Feed */}
        <div className="lg:col-span-7 space-y-4">
          {storageMode !== 'loading' && reviews.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
              <p className="text-xs sm:text-sm font-medium text-[#4B617D] tabular-nums">
                Showing {visibleReviews.length} of {sortedReviews.length}{' '}
                {sortedReviews.length === 1 ? 'review' : 'reviews'}
              </p>

              <div className="flex items-center gap-2">
                <label
                  htmlFor={`reviews-sort-${toolSlug ?? 'page'}`}
                  className="text-xs font-medium text-[#5B708B]"
                >
                  Sort by:
                </label>
                <select
                  id={`reviews-sort-${toolSlug ?? 'page'}`}
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortOption);
                    setVisibleCount(REVIEWS_PER_PAGE);
                  }}
                  className="h-9 px-3 rounded-lg border border-[#D4E0EE] bg-white text-xs sm:text-sm font-medium text-[#12345A] focus:outline-none focus:border-[#16C6C9]"
                >
                  <option value="newest">Newest</option>
                  <option value="highest">Highest Rating</option>
                  <option value="lowest">Lowest Rating</option>
                </select>
              </div>
            </div>
          )}

          {storageMode === 'loading' ? (
            <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-8 text-center text-sm text-[#5B708B]">
              Loading reviews...
            </div>
          ) : visibleReviews.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-4">
                {visibleReviews.map((item) => {
                  const isHidden = item.status === 'hidden';
                  const isPending = item.status === 'pending';
                  return (
                    <article
                      key={item.id}
                      className={`rounded-xl border p-5 space-y-2.5 ${
                        isHidden || isPending
                          ? 'border-[#FECACA] bg-[#FEF2F2]/40'
                          : 'border-[#DCE5F0] bg-[#FAFBFD]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-display font-semibold text-[#12345A]">
                            {item.name}
                          </span>
                          <span aria-hidden="true" className="text-[#94A8C0]">
                            ·
                          </span>
                          <time
                            dateTime={item.createdAt}
                            className="text-xs text-[#5B708B] tabular-nums"
                          >
                            {formatReviewDate(item.createdAt)}
                          </time>
                          {!toolSlug && item.toolSlug && item.toolName && (
                            <>
                              <span aria-hidden="true" className="text-[#94A8C0]">
                                ·
                              </span>
                              <Link
                                to={`/tools/${item.toolSlug}/`}
                                className="text-xs font-medium text-[#0C8588] hover:text-[#12345A] underline underline-offset-2"
                              >
                                {item.toolName}
                              </Link>
                            </>
                          )}
                          {(isHidden || isPending) && (
                            <>
                              <span aria-hidden="true" className="text-[#94A8C0]">
                                ·
                              </span>
                              <span className="text-xs font-semibold text-[#991B1B]">
                                {isPending ? 'Pending Approval' : 'Hidden by Moderator'}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <StarRow rating={item.rating} size="sm" />
                          <span className="text-xs font-semibold text-[#12345A] tabular-nums">
                            {item.rating}/5
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-[#39506B] leading-relaxed whitespace-pre-line break-words">
                        {item.comment}
                      </p>

                      {(adminToken || storageMode === 'local') && (
                        <div className="pt-2 border-t border-[#E6EEF7] flex flex-wrap items-center gap-3 text-xs">
                          {adminToken && (
                            <>
                              {item.status !== 'approved' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStatus(item, 'approved')}
                                  className="inline-flex items-center gap-1 font-medium text-[#065F46] hover:underline"
                                >
                                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Approve</span>
                                </button>
                              )}
                              {item.status !== 'hidden' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStatus(item, 'hidden')}
                                  className="inline-flex items-center gap-1 font-medium text-[#12345A] hover:text-[#0C8588]"
                                >
                                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Hide</span>
                                </button>
                              )}
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteReview(item.id)}
                            className="inline-flex items-center gap-1 font-medium text-[#991B1B] hover:underline"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {remainingCount > 0 && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + REVIEWS_PER_PAGE)}
                    className="h-10 px-5 rounded-lg border border-[#C8D7E8] bg-white text-sm font-semibold text-[#12345A] hover:border-[#16C6C9] transition-colors"
                  >
                    Load More Reviews ({remainingCount} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-8 text-center space-y-2">
              <p className="font-display font-semibold text-base text-[#12345A]">
                No reviews yet
              </p>
              <p className="text-sm text-[#4B617D] max-w-md mx-auto">
                Ratings and comments appear here only from genuine user submissions. Share the first review using the form.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );

  if (embedded) {
    return (
      <section
        id="tool-reviews"
        aria-labelledby={headingId}
        className="mt-8 bg-white rounded-2xl border border-[#DCE5F0] p-6 sm:p-8"
      >
        {innerContent}
      </section>
    );
  }

  if (isDedicatedPage) {
    return (
      <section aria-labelledby={headingId} className="bg-white rounded-2xl border border-[#DCE5F0] p-6 sm:p-10">
        {innerContent}
      </section>
    );
  }

  return (
    <section
      id="reviews-ratings"
      aria-labelledby={headingId}
      className="bg-white border-y border-[#DCE5F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {innerContent}
      </div>
    </section>
  );
}
