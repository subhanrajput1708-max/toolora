import { Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AiChatProvider } from './context/AiChatContext';
import { ThemeProvider } from './context/ThemeContext';
import { getRuntimeBasePath } from './utils/paths';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import {
  SplitAboutPage,
  SplitAdminReviewsPage,
  SplitAllToolsPage,
  SplitContactPage,
  SplitDisclaimerPage,
  SplitNotFoundPage,
  SplitPrivacyPolicyPage,
  SplitReviewsPage,
  SplitSitemapPage,
  SplitTermsPage,
  SplitToolDetailPage,
} from './routes/routeLoaders';

function RouteLoadingFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-sm text-[#4D627D] dark:text-[#9EB3CC]">
      Loading page...
    </div>
  );
}

export function AppShell() {
  return (
    <ThemeProvider>
      <AiChatProvider>
        <Layout>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/index.html" element={<HomePage />} />
              <Route path="/tools" element={<SplitAllToolsPage />} />
              <Route path="/tools/:slug" element={<SplitToolDetailPage />} />
              <Route path="/about" element={<SplitAboutPage />} />
              <Route path="/contact" element={<SplitContactPage />} />
              <Route path="/reviews" element={<SplitReviewsPage />} />
              <Route path="/admin/reviews" element={<SplitAdminReviewsPage />} />
              <Route path="/sitemap" element={<SplitSitemapPage />} />
              <Route path="/privacy-policy" element={<SplitPrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<SplitTermsPage />} />
              <Route path="/disclaimer" element={<SplitDisclaimerPage />} />
              <Route path="*" element={<SplitNotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </AiChatProvider>
    </ThemeProvider>
  );
}

export default function App() {
  const basename = getRuntimeBasePath();

  return (
    <BrowserRouter basename={basename}>
      <AppShell />
    </BrowserRouter>
  );
}
