import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { preloadRouteForPath } from './routes/routeLoaders.ts';
import './index.css';

const rootElement = document.getElementById('root');

if (rootElement) {
  const hasPrerenderedContent =
    rootElement.childElementCount > 0 &&
    !rootElement.querySelector('[data-boot-fallback]');

  const boot = async () => {
    const appTree = (
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    );

    if (hasPrerenderedContent) {
      try {
        await preloadRouteForPath(window.location.pathname);
        hydrateRoot(rootElement, appTree);
      } catch {
        createRoot(rootElement).render(appTree);
      }
    } else {
      createRoot(rootElement).render(appTree);
    }

    (window as { __TOOLORAHUB_MOUNTED__?: boolean }).__TOOLORAHUB_MOUNTED__ = true;
  };

  void boot();
}
