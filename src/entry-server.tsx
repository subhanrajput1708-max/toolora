import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App.tsx';
import { SITE_CONFIG } from './data/site.ts';
import { ALL_TOOLS } from './data/tools.ts';
import { preloadAllSsrModules } from './routes/routeLoaders.ts';
import { SeoCollectorProvider, type PageMetaOptions } from './utils/seo.ts';

export { ALL_TOOLS, preloadAllSsrModules, SITE_CONFIG };

export function renderRoute(url: string): {
  appHtml: string;
  meta: PageMetaOptions | null;
} {
  let collectedMeta: PageMetaOptions | null = null;

  const appHtml = renderToString(
    <SeoCollectorProvider
      onCollect={(meta) => {
        collectedMeta = meta;
      }}
    >
      <StaticRouter location={url}>
        <AppShell />
      </StaticRouter>
    </SeoCollectorProvider>
  );

  return { appHtml, meta: collectedMeta };
}
