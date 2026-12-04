import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { usePageMeta } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ReviewsSection } from '../components/ReviewsSection';

export function ReviewsPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const shouldFocusForm =
    searchParams.get('write') === '1' || location.hash === '#write-review';

  usePageMeta({
    title: 'Reviews & Ratings | TooloraHub',
    description:
      'Read genuine user reviews and ratings for TooloraHub’s 50 free online tools, or submit your own star rating and feedback.',
    path: '/reviews/',
  });

  useEffect(() => {
    if (location.hash === '#write-review') {
      const target = document.getElementById('write-review');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <Breadcrumbs items={[{ label: 'Reviews & Ratings' }]} />
      <ReviewsSection isDedicatedPage autoFocusForm={shouldFocusForm} />
    </div>
  );
}
