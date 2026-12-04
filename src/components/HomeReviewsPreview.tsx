import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquarePlus } from 'lucide-react';
import {
  fetchReviewsFromSource,
  formatReviewDate,
  type ReviewItem,
  type ReviewStats,
} from '../utils/reviewsApi';
import { ILLUSTRATIVE_SAMPLE_REVIEWS } from '../data/sampleReviews';
import { StarRow } from './ReviewsSection';

export function HomeReviewsPreview() {
  const [recentReviews, setRecentReviews] = useState<ReviewItem[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    totalCount: 0,
    averageRating: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void fetchReviewsFromSource().then((res) => {
      if (!active) return;
      const approved = res.reviews.filter((r) => (r.status ?? 'approved') === 'approved');
      setRecentReviews(approved.slice(0, 3));
      setStats(res.stats);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const showIllustrativeFallback = !loading && recentReviews.length === 0;
  const illustrativePreview = ILLUSTRATIVE_SAMPLE_REVIEWS.slice(0, 3);

  return (
    <section
      id="homepage-reviews"
      aria-labelledby="homepage-reviews-heading"
      className="bg-white border-t border-[#DCE5F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {/* Compact Header + Honest Rating Summary + Action Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="space-y-2">
            <h2
              id="homepage-reviews-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-[#12345A]"
            >
              What Users Say About TooloraHub
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <StarRow rating={stats.averageRating} size="md" />
              {stats.totalCount > 0 ? (
                <span className="font-display font-bold text-[#12345A] tabular-nums">
                  {stats.averageRating.toFixed(1)} / 5.0
                </span>
              ) : (
                <span className="font-medium text-[#4B617D]">No genuine ratings yet</span>
              )}
              <span aria-hidden="true" className="text-[#CBD7E6]">
                |
              </span>
              <span className="text-[#4B617D] tabular-nums">
                {stats.totalCount} {stats.totalCount === 1 ? 'genuine review' : 'genuine reviews'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/reviews/?write=1#write-review"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] transition-colors whitespace-nowrap"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#16C6C9]" aria-hidden="true" />
              <span>Write a Review</span>
            </Link>
            <Link
              to="/reviews/"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-[#C8D7E8] bg-[#F8FBFF] text-[#12345A] text-sm font-semibold hover:border-[#16C6C9] hover:bg-white transition-colors whitespace-nowrap"
            >
              <span>View All Reviews</span>
              <ArrowRight className="w-4 h-4 text-[#0FA7AA]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Genuine Reviews Preview or Transparent Illustrative Examples */}
        {loading ? (
          <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-6 text-center text-sm text-[#5B708B]">
            Loading recent reviews...
          </div>
        ) : !showIllustrativeFallback ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentReviews.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <StarRow rating={item.rating} size="sm" />
                    <span className="text-xs font-semibold text-[#12345A] tabular-nums">
                      {item.rating}/5
                    </span>
                  </div>
                  {item.title && (
                    <h3 className="font-display font-semibold text-sm text-[#12345A]">
                      {item.title}
                    </h3>
                  )}
                  <p className="text-sm text-[#39506B] leading-relaxed line-clamp-3 break-words">
                    {item.comment}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E6EEF7] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-display font-semibold text-[#12345A] truncate">
                    {item.name}
                  </span>
                  <div className="flex items-center gap-2 text-[#5B708B]">
                    {item.toolSlug && item.toolName && (
                      <Link
                        to={`/tools/${item.toolSlug}/`}
                        className="font-medium text-[#0C8588] hover:text-[#12345A] underline underline-offset-2"
                      >
                        {item.toolName}
                      </Link>
                    )}
                    <time dateTime={item.createdAt} className="tabular-nums">
                      {formatReviewDate(item.createdAt)}
                    </time>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-[#4B617D]">
              <strong className="font-semibold text-[#12345A]">Illustrative Examples:</strong>{' '}
              The cards below show example feedback layout while genuine visitor reviews are being collected. They are not real customer testimonials and are excluded from genuine rating totals.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {illustrativePreview.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-dashed border-[#C8D7E8] bg-[#FAFBFD] p-5 space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <StarRow rating={item.rating} size="sm" />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0C8588]">
                        Illustrative Example
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-sm text-[#12345A]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#39506B] leading-relaxed line-clamp-3">
                      {item.comment}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E6EEF7] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-display font-semibold text-[#12345A]">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-2 text-[#5B708B]">
                      <Link
                        to={`/tools/${item.toolSlug}/`}
                        className="font-medium text-[#0C8588] hover:text-[#12345A] underline underline-offset-2"
                      >
                        {item.toolName}
                      </Link>
                      <time dateTime={item.createdAt} className="tabular-nums">
                        {formatReviewDate(item.createdAt)}
                      </time>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
