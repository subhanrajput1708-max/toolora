import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquarePlus } from 'lucide-react';
import {
  fetchReviewsFromSource,
  formatReviewDate,
  isStaticHostingEnvironment,
  type ReviewItem,
  type ReviewStats,
} from '../utils/reviewsApi';
import { StarRow } from './StarRow';

export function HomeReviewsPreview() {
  const staticHost = isStaticHostingEnvironment();
  const [recentReviews, setRecentReviews] = useState<ReviewItem[]>([]);
  const [stats, setStats] = useState<ReviewStats>({
    totalCount: 0,
    averageRating: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  const [loading, setLoading] = useState(!staticHost);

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

  return (
    <section
      id="homepage-reviews"
      aria-labelledby="homepage-reviews-heading"
      className="bg-white dark:bg-[#112238] border-t border-[#DCE5F0] dark:border-[#28456A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {/* Compact Header + Honest Rating Summary + Action Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="space-y-2">
            <h2
              id="homepage-reviews-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-[#12345A] dark:text-[#F1F5F9]"
            >
              Visitor Reviews &amp; Ratings
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <StarRow rating={stats.averageRating} size="md" />
              {stats.totalCount > 0 ? (
                <span className="font-display font-bold text-[#12345A] dark:text-[#F1F5F9] tabular-nums">
                  {stats.averageRating.toFixed(1)} / 5.0
                </span>
              ) : (
                <span className="font-medium text-[#4B617D] dark:text-[#C7D6E8]">No approved ratings yet</span>
              )}
              <span aria-hidden="true" className="text-[#94A8C0] dark:text-[#4F6B8E]">
                |
              </span>
              <span className="text-[#4B617D] dark:text-[#C7D6E8] tabular-nums">
                {stats.totalCount} {stats.totalCount === 1 ? 'genuine review' : 'genuine reviews'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/reviews/?write=1#write-review"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#12345A] dark:bg-[#1B497D] text-white text-sm font-semibold hover:bg-[#1A4678] dark:hover:bg-[#245B9A] transition-colors whitespace-nowrap"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#16C6C9]" aria-hidden="true" />
              <span>Write a Review</span>
            </Link>
            <Link
              to="/reviews/"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-[#C8D7E8] dark:border-[#28456A] bg-[#F8FBFF] dark:bg-[#162C46] text-[#12345A] dark:text-[#F1F5F9] text-sm font-semibold hover:border-[#09696C] dark:hover:border-[#2DD4BF] hover:bg-white dark:hover:bg-[#1F3B5E] transition-colors whitespace-nowrap"
            >
              <span>Reviews Page</span>
              <ArrowRight className="w-4 h-4 text-[#09696C] dark:text-[#5EEAD4]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Genuine Approved Reviews or Honest Empty State */}
        {loading ? (
          <div className="rounded-xl border border-[#DCE5F0] dark:border-[#28456A] bg-[#FAFBFD] dark:bg-[#162C46] p-6 text-center text-sm text-[#4D627D] dark:text-[#9EB3CC]">
            Loading reviews...
          </div>
        ) : recentReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentReviews.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE5F0] dark:border-[#28456A] bg-[#FAFBFD] dark:bg-[#162C46] p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <StarRow rating={item.rating} size="sm" />
                    <span className="text-xs font-semibold text-[#12345A] dark:text-[#F1F5F9] tabular-nums">
                      {item.rating}/5
                    </span>
                  </div>
                  {item.title && (
                    <h3 className="font-display font-semibold text-sm text-[#12345A] dark:text-[#F1F5F9]">
                      {item.title}
                    </h3>
                  )}
                  <p className="text-sm text-[#39506B] dark:text-[#CBD5E1] leading-relaxed line-clamp-3 break-words">
                    {item.comment}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E6EEF7] dark:border-[#28456A] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-display font-semibold text-[#12345A] dark:text-[#F1F5F9] truncate">
                    {item.name}
                  </span>
                  <div className="flex items-center gap-2 text-[#4D627D] dark:text-[#9EB3CC]">
                    {item.toolSlug && item.toolName && (
                      <Link
                        to={`/tools/${item.toolSlug}/`}
                        className="font-medium text-[#09696C] dark:text-[#5EEAD4] hover:text-[#12345A] dark:hover:text-white underline underline-offset-2"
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
          <div className="rounded-xl border border-[#DCE5F0] dark:border-[#28456A] bg-[#FAFBFD] dark:bg-[#162C46] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <h3 className="font-display font-semibold text-base text-[#12345A] dark:text-[#F1F5F9]">
                No approved visitor reviews yet
              </h3>
              <p className="text-sm text-[#4B617D] dark:text-[#C7D6E8] leading-relaxed">
                TooloraHub displays only genuine visitor feedback—never sample or placeholder ratings. Try any tool and share an honest review on the Reviews page.
              </p>
            </div>
            <Link
              to="/reviews/?write=1#write-review"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-[#C8D7E8] dark:border-[#28456A] bg-white dark:bg-[#112238] text-[#12345A] dark:text-[#F1F5F9] text-sm font-semibold hover:border-[#09696C] dark:hover:border-[#2DD4BF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Share Your Feedback</span>
              <ArrowRight className="w-4 h-4 text-[#09696C] dark:text-[#5EEAD4]" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
