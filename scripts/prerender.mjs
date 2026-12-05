import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrTempDir = path.join(rootDir, '.ssr-temp');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getRelativePrefixForRoute(routePath) {
  if (routePath === '/404.html') return './';
  const segments = routePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  if (segments.length === 0) return './';
  return '../'.repeat(segments.length);
}

function rewriteAssetPrefix(html, prefix) {
  return html
    .replace(/(["'])\.\/assets\//g, `$1${prefix}assets/`)
    .replace(/(["'])\.\/logo\.png(["'])/g, `$1${prefix}logo.png$2`)
    .replace(/(["'])\.\/sitemap\.xml(["'])/g, `$1${prefix}sitemap.xml$2`);
}

function serializeJsonLd(schema) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

function injectPrerenderedPage(templateHtml, route, appHtml, collectedMeta, domain) {
  const effectivePath = collectedMeta?.path ?? route.routePath;
  const normalizedPath = effectivePath.startsWith('/') ? effectivePath : `/${effectivePath}`;
  const canonicalUrl = `${domain}${normalizedPath}`;
  const safeTitle = escapeHtmlAttr(collectedMeta?.title ?? route.title);
  const safeDesc = escapeHtmlAttr(collectedMeta?.description ?? route.description);
  const safeRobots = escapeHtmlAttr(collectedMeta?.robots ?? route.robots ?? 'index, follow');
  const prefix = getRelativePrefixForRoute(route.routePath);

  if (!templateHtml.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html template.');
  }

  let html = templateHtml.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);

  html = html
    .replace(/<title>.*?<\/title>/s, () => `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta name="robots" content="${safeRobots}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
      () => `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta name="twitter:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
      () => `<meta name="twitter:description" content="${safeDesc}" />`
    );

  // Remove any stale dynamic schema tag before inserting the route schema
  html = html.replace(/<script\s+id="toolorahub-page-schema"[^>]*>.*?<\/script>\s*/s, '');
  if (collectedMeta?.schema) {
    const schemaScript = `<script id="toolorahub-page-schema" type="application/ld+json">${serializeJsonLd(
      collectedMeta.schema
    )}</script>`;
    html = html.replace('</head>', () => `    ${schemaScript}\n  </head>`);
  }

  return rewriteAssetPrefix(html, prefix);
}

async function main() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing client build output at ${indexHtmlPath}`);
  }

  const ssrEntryCandidates = ['entry-server.js', 'entry-server.mjs'];
  const ssrEntryPath = ssrEntryCandidates
    .map((file) => path.join(ssrTempDir, file))
    .find((candidate) => fs.existsSync(candidate));

  if (!ssrEntryPath) {
    throw new Error(`Missing SSR bundle in ${ssrTempDir}`);
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
  const { ALL_TOOLS, SITE_CONFIG, preloadAllSsrModules, renderRoute } = ssrModule;

  await preloadAllSsrModules();

  const routes = [
    {
      routePath: '/',
      title: SITE_CONFIG.homeTitle,
      description: SITE_CONFIG.description,
    },
    {
      routePath: '/tools/',
      title: 'All 50 Free Online Tools | TooloraHub',
      description:
        'Browse all 50 free browser-based utilities on TooloraHub across Text, Calculators, Finance, Date & Time, Conversions, Productivity, and Web Tools.',
    },
    {
      routePath: '/reviews/',
      title: 'Reviews & Ratings | TooloraHub',
      description:
        'Read genuine user reviews and ratings for TooloraHub’s 50 free online tools, or submit your own star rating and feedback.',
    },
    {
      routePath: '/about/',
      title: 'About TooloraHub & Muhammad Subhan | TooloraHub',
      description:
        'Learn what TooloraHub is, how its 50 utilities across 7 categories and Toolora Assistant work, and meet developer Muhammad Subhan (6 years of experience).',
    },
    {
      routePath: '/contact/',
      title: 'Contact Us — Support & Tool Ideas | TooloraHub',
      description:
        'Contact TooloraHub developer Muhammad Subhan via email, phone, or the validated email-draft form for tool ideas, bug reports, or feedback.',
    },
    {
      routePath: '/sitemap/',
      title: 'Sitemap — All Pages & 50 Free Tools | TooloraHub',
      description:
        'Browse the complete TooloraHub sitemap with direct links to all 50 free browser tools across 7 categories, core site pages, and legal policies.',
    },
    {
      routePath: '/privacy-policy/',
      title: 'Privacy Policy | TooloraHub',
      description:
        'Read TooloraHub’s Privacy Policy covering local browser tools, Toolora Assistant, voluntary contact details, cookies, and user rights.',
    },
    {
      routePath: '/terms-and-conditions/',
      title: 'Terms & Conditions | TooloraHub',
      description:
        'Review TooloraHub’s Terms & Conditions covering permitted use, user responsibilities, accuracy limits, intellectual property, and liability.',
    },
    {
      routePath: '/disclaimer/',
      title: 'Disclaimer | TooloraHub',
      description:
        'Read the TooloraHub Disclaimer regarding general informational use, calculator and tool guide limitations, and verification responsibilities.',
    },
    {
      routePath: '/admin/reviews/',
      title: 'Review Moderation | TooloraHub',
      description: 'Restricted moderation interface for TooloraHub visitor reviews.',
      robots: 'noindex, nofollow',
    },
    ...ALL_TOOLS.map((tool) => ({
      routePath: tool.path,
      title: tool.metaTitle,
      description: tool.metaDescription,
    })),
    {
      routePath: '/404.html',
      title: 'Page Not Found (404) | TooloraHub',
      description: 'The requested page could not be found on TooloraHub.',
      robots: 'noindex, follow',
    },
  ];

  let renderedCount = 0;

  for (const route of routes) {
    const { appHtml, meta } = renderRoute(route.routePath);

    if (!appHtml || appHtml.includes('Loading page...') || appHtml.includes('Loading tool interface...')) {
      throw new Error(`SSR rendered a Suspense fallback or empty markup for route ${route.routePath}`);
    }

    let finalHtml = injectPrerenderedPage(templateHtml, route, appHtml, meta, SITE_CONFIG.domain);

    if (route.routePath === '/404.html') {
      const baseResolverScript = `<script>(function(){var b=document.createElement('base');var p=window.location.pathname;b.href=(window.location.hostname.endsWith('github.io')&&(p==='/toolora'||p.startsWith('/toolora/')))?'/toolora/':'/';document.head.prepend(b);})();</script>`;
      finalHtml = finalHtml.replace('<head>', `<head>\n    ${baseResolverScript}`);
      fs.writeFileSync(path.join(distDir, '404.html'), finalHtml, 'utf-8');
    } else if (route.routePath === '/') {
      fs.writeFileSync(indexHtmlPath, finalHtml, 'utf-8');
    } else {
      const relDir = route.routePath.replace(/^\/+|\/+$/g, '');
      const targetDir = path.join(distDir, relDir);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), finalHtml, 'utf-8');
    }

    renderedCount += 1;
  }

  const lastMod = new Date().toISOString().slice(0, 10);
  const xmlEntries = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/tools/', changefreq: 'weekly', priority: '0.9' },
    { path: '/reviews/', changefreq: 'weekly', priority: '0.8' },
    { path: '/sitemap/', changefreq: 'weekly', priority: '0.7' },
    { path: '/about/', changefreq: 'monthly', priority: '0.7' },
    { path: '/contact/', changefreq: 'monthly', priority: '0.7' },
    { path: '/privacy-policy/', changefreq: 'yearly', priority: '0.4' },
    { path: '/terms-and-conditions/', changefreq: 'yearly', priority: '0.4' },
    { path: '/disclaimer/', changefreq: 'yearly', priority: '0.4' },
    ...ALL_TOOLS.map((tool) => ({
      path: tool.path,
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ];

  const xmlBody = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...xmlEntries.map(
      (item) =>
        `  <url>\n    <loc>${SITE_CONFIG.domain}${item.path}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xmlBody, 'utf-8');
  const publicSitemap = path.join(rootDir, 'public', 'sitemap.xml');
  if (fs.existsSync(path.join(rootDir, 'public'))) {
    fs.writeFileSync(publicSitemap, xmlBody, 'utf-8');
  }

  const cnameSrc = path.join(rootDir, 'CNAME');
  const cnameDest = path.join(distDir, 'CNAME');
  if (fs.existsSync(cnameSrc)) {
    fs.copyFileSync(cnameSrc, cnameDest);
  }

  const adsSrc = path.join(rootDir, 'ads.txt');
  const adsDest = path.join(distDir, 'ads.txt');
  if (fs.existsSync(adsSrc)) {
    fs.copyFileSync(adsSrc, adsDest);
  }

  const nojekyllDest = path.join(distDir, '.nojekyll');
  if (!fs.existsSync(nojekyllDest)) {
    fs.writeFileSync(nojekyllDest, '', 'utf-8');
  }

  console.log(`Prerendered ${renderedCount} routes and generated ${xmlEntries.length}-URL sitemap.xml.`);
}

try {
  await main();
} finally {
  fs.rmSync(ssrTempDir, { recursive: true, force: true });
}
