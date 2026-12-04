import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Star, Trash2 } from 'lucide-react';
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
import { ILLUSTRATIVE_SAMPLE_REVIEWS } from '../data/sampleReviews';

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

  // Review submission form state
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  const loadReviews = useCallback(async () => {
    const result = await fetchReviewsFromSource({ toolSlug });
    setReviews(result.reviews);
    setStats(result.stats);
    setStorageMode(result.storageMode);
  }, [toolSlug]);

  useEffect(() => {
    setVisibleCount(REVIEWS_PER_PAGE);
    setFormError('');
    setFormSuccess('');
    void loadReviews();
  }, [loadReviews]);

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
    const cleanTitle = sanitizeClientInput(title).replace(/\s+/g, ' ');
    const cleanComment = sanitizeClientInput(comment);

    if (cleanName.length < 2 || cleanName.length > 60) {
      setFormError('Please enter your name or nickname (2–60 characters).');
      return;
    }
    if (/https?:\/\/|www\./i.test(cleanName)) {
      setFormError('Please enter a display name without website URLs.');
      return;
    }
    if (cleanTitle.length < 3 || cleanTitle.length > 100) {
      setFormError('Please enter a concise review title (3–100 characters).');
      return;
    }
    if (/https?:\/\/|www\./i.test(cleanTitle)) {
      setFormError('Please enter a review title without website URLs.');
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

    const urlMatches = cleanComment.match(/https?:\/\/|www\./gi) ?? [];
    if (urlMatches.length > 2 || /(.)\1{14,}/.test(cleanComment)) {
      setFormError(
        'Your review looks like spam. Please remove excessive links or repeated characters.'
      );
      return;
    }

    setSubmitting(true);

    if (storageMode === 'local') {
      const localItems = readLocalReviews();
      const duplicate = localItems.some(
        (r) =>
          r.name.toLowerCase() === cleanName.toLowerCase() &&
          (r.title ?? '').toLowerCase() === cleanTitle.toLowerCase() &&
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
        title: cleanTitle,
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
      setTitle('');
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
          title: cleanTitle,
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
      };
      if (!res.ok || !data.ok) {
        setFormError(data.error || 'Could not submit your review right now.');
        return;
      }

      await loadReviews();
      setName('');
      setTitle('');
      setRating(0);
      setComment('');
      setFormSuccess(
        data.pendingApproval
          ? 'Thank you! Your review has been received and will appear publicly once approved by a moderator.'
          : 'Thank you! Your review has been published.'
      );
    } catch {
      setFormError('Network error while submitting your review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteLocalReview = (id: string) => {
    if (storageMode !== 'local') return;
    const updatedAll = readLocalReviews().filter((r) => r.id !== id);
    writeLocalReviews(updatedAll);
    const scoped = toolSlug
      ? updatedAll.filter((r) => r.toolSlug === toolSlug)
      : updatedAll;
    setReviews(scoped.filter((r) => (r.status ?? 'approved') === 'approved'));
    setStats(computeLocalStats(scoped));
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
      <div className="mb-8">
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Genuine Summary + Review Submission Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#5B708B]">
                  {toolName ? `${toolName} Genuine Rating` : 'Average Genuine Rating'}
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
                    No genuine ratings yet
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
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor={`review-title-${toolSlug ?? 'page'}`}
                  className="block text-sm font-medium text-[#12345A]"
                >
                  Review Title <span className="text-[#C83E3B]">*</span>
                </label>
                <span className="text-xs text-[#5B708B] tabular-nums">
                  {title.trim().length}/100
                </span>
              </div>
              <input
                id={`review-title-${toolSlug ?? 'page'}`}
                type="text"
                maxLength={100}
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Short summary of your experience"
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
                Note: On static hosting without the Node review server, submitted reviews are saved locally in this browser and are not shared across devices.
              </p>
            )}
          </form>
        </div>

        {/* Right Column: Genuine Visitor Reviews Feed */}
        <div className="lg:col-span-7 space-y-4">
          {storageMode !== 'loading' && reviews.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
              <p className="text-xs sm:text-sm font-medium text-[#4B617D] tabular-nums">
                Showing {visibleReviews.length} of {sortedReviews.length}{' '}
                {sortedReviews.length === 1 ? 'genuine review' : 'genuine reviews'}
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
                {visibleReviews.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-5 space-y-2.5"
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
                      </div>

                      <div className="flex items-center gap-2">
                        <StarRow rating={item.rating} size="sm" />
                        <span className="text-xs font-semibold text-[#12345A] tabular-nums">
                          {item.rating}/5
                        </span>
                      </div>
                    </div>

                    {item.title && (
                      <h3 className="font-display font-semibold text-base text-[#12345A]">
                        {item.title}
                      </h3>
                    )}

                    <p className="text-sm text-[#39506B] leading-relaxed whitespace-pre-line break-words">
                      {item.comment}
                    </p>

                    {storageMode === 'local' && (
                      <div className="pt-2 border-t border-[#E6EEF7] flex justify-end text-xs">
                        <button
                          type="button"
                          onClick={() => handleDeleteLocalReview(item.id)}
                          className="inline-flex items-center gap-1 font-medium text-[#991B1B] hover:underline"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Remove from this browser</span>
                        </button>
                      </div>
                    )}
                  </article>
                ))}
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
                No genuine visitor reviews yet
              </p>
              <p className="text-sm text-[#4B617D] max-w-md mx-auto">
                Only real visitor submissions appear in the genuine reviews feed above. Share the first rating using the form.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 8 Clearly Labeled Illustrative Example Review Cards on Main Reviews View */}
      {!toolSlug && (
        <div
          aria-labelledby="illustrative-reviews-heading"
          className="mt-10 pt-8 border-t border-[#E6EEF7] space-y-5"
        >
          <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-4 sm:p-5 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#0C8588] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2
                id="illustrative-reviews-heading"
                className="font-display font-bold text-lg sm:text-xl text-[#12345A]"
              >
                Illustrative Example Reviews ({ILLUSTRATIVE_SAMPLE_REVIEWS.length} Sample Cards)
              </h2>
              <p className="text-xs sm:text-sm text-[#4B617D] leading-relaxed">
                Notice: The {ILLUSTRATIVE_SAMPLE_REVIEWS.length} cards below are clearly labeled illustrative examples demonstrating how tool feedback appears on TooloraHub while genuine visitor reviews are collected. They are not verified customer testimonials and are not included in the genuine rating average above.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ILLUSTRATIVE_SAMPLE_REVIEWS.map((sample) => (
              <article
                key={sample.id}
                className="flex flex-col justify-between rounded-xl border border-dashed border-[#C8D7E8] bg-[#FAFBFD] p-5 space-y-2.5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-[#5B708B]">
                      <span className="font-semibold uppercase tracking-wider text-[#0C8588]">
                        Illustrative Example
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={sample.createdAt} className="tabular-nums">
                        {formatReviewDate(sample.createdAt)}
                      </time>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <StarRow rating={sample.rating} size="sm" />
                      <span className="text-xs font-semibold text-[#12345A] tabular-nums">
                        {sample.rating}/5
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display font-semibold text-base text-[#12345A]">
                    {sample.title}
                  </h3>
                  <p className="text-sm text-[#39506B] leading-relaxed">
                    {sample.comment}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#E6EEF7] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-display font-semibold text-[#12345A]">
                    {sample.name}
                  </span>
                  <Link
                    to={`/tools/${sample.toolSlug}/`}
                    className="font-medium text-[#0C8588] hover:text-[#12345A] underline underline-offset-2"
                  >
                    {sample.toolName}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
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
