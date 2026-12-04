import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AiChatProvider } from './context/AiChatContext';
import { ThemeProvider } from './context/ThemeContext';
import { getRuntimeBasePath } from './utils/paths';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const AllToolsPage = lazy(() =>
  import('./pages/AllToolsPage').then((m) => ({ default: m.AllToolsPage }))
);
const ToolDetailPage = lazy(() =>
  import('./pages/ToolDetailPage').then((m) => ({ default: m.ToolDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const AdminReviewsPage = lazy(() =>
  import('./pages/AdminReviewsPage').then((m) => ({ default: m.AdminReviewsPage }))
);
const SitemapPage = lazy(() =>
  import('./pages/SitemapPage').then((m) => ({ default: m.SitemapPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const DisclaimerPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.DisclaimerPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm text-[#4D627D] dark:text-[#9EB3CC]">
      Loading page...
    </div>
  );
}

export default function App() {
  const basename = getRuntimeBasePath();

  return (
    <ThemeProvider>
      <BrowserRouter basename={basename}>
        <AiChatProvider>
          <Layout>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/index.html" element={<HomePage />} />
                <Route path="/tools" element={<AllToolsPage />} />
                <Route path="/tools/:slug" element={<ToolDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/admin/reviews" element={<AdminReviewsPage />} />
                <Route path="/sitemap" element={<SitemapPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/disclaimer" element={<DisclaimerPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </AiChatProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
