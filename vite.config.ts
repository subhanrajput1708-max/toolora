import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import { ALL_TOOLS } from './src/data/tools.ts';
import { SITE_CONFIG } from './src/data/site.ts';

interface StaticRouteMeta {
  routePath: string;
  title: string;
  description: string;
  robots?: string;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getRelativePrefixForRoute(routePath: string): string {
  if (routePath === '/404.html') return './';
  const segments = routePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  if (segments.length === 0) return './';
  return '../'.repeat(segments.length);
}

function rewriteAssetPrefix(html: string, prefix: string): string {
  return html
    .replace(/(["'])\.\/assets\//g, `$1${prefix}assets/`)
    .replace(/(["'])\.\/logo\.png(["'])/g, `$1${prefix}logo.png$2`)
    .replace(/(["'])\.\/sitemap\.xml(["'])/g, `$1${prefix}sitemap.xml$2`);
}

function injectRouteMeta(baseHtml: string, meta: StaticRouteMeta): string {
  const canonicalUrl = `${SITE_CONFIG.domain}${meta.routePath}`;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeRobots = escapeHtmlAttr(meta.robots ?? 'index, follow');
  const prefix = getRelativePrefixForRoute(meta.routePath);

  const metaUpdated = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="robots" content="${safeRobots}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  return rewriteAssetPrefix(metaUpdated, prefix);
}

export default defineConfig(({ command }) => {
  const isBuild = command === 'build';

  return {
    base: isBuild ? './' : '/',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'rewrite-public-favicon-base',
        transformIndexHtml(html: string): string {
          if (!isBuild) return html;
          return html
            .replace(/href="\/logo\.png"/g, 'href="./logo.png"')
            .replace(/href="\/sitemap\.xml"/g, 'href="./sitemap.xml"');
        },
      },
      {
        name: 'copy-assets-and-static-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) return;
          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

          const staticRoutes: StaticRouteMeta[] = [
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
          ];

          for (const route of staticRoutes) {
            const relDir = route.routePath.replace(/^\/+|\/+$/g, '');
            if (!relDir) continue;
            const targetDir = path.join(distDir, relDir);
            fs.mkdirSync(targetDir, { recursive: true });
            fs.writeFileSync(path.join(targetDir, 'index.html'), injectRouteMeta(baseHtml, route), 'utf-8');
          }

          const rawNotFoundHtml = injectRouteMeta(baseHtml, {
            routePath: '/404.html',
            title: 'Page Not Found (404) | TooloraHub',
            description: 'The requested page could not be found on TooloraHub.',
            robots: 'noindex, follow',
          });
          const baseResolverScript = `<script>(function(){var b=document.createElement('base');var p=window.location.pathname;b.href=(window.location.hostname.endsWith('github.io')&&(p==='/toolora'||p.startsWith('/toolora/')))?'/toolora/':'/';document.head.prepend(b);})();</script>`;
          const notFoundHtml = rawNotFoundHtml.replace('<head>', `<head>\n    ${baseResolverScript}`);
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

          const lastMod = new Date().toISOString().slice(0, 10);
          const xmlEntries: Array<{ path: string; changefreq: string; priority: string }> = [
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

          const rootDir = import.meta.dirname;
          const cnameSrc = path.join(rootDir, 'CNAME');
          const cnameDest = path.join(distDir, 'CNAME');
          if (fs.existsSync(cnameSrc)) {
            fs.copyFileSync(cnameSrc, cnameDest);
          }

          const nojekyllDest = path.join(distDir, '.nojekyll');
          if (!fs.existsSync(nojekyllDest)) {
            fs.writeFileSync(nojekyllDest, '', 'utf-8');
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('node_modules/qrcode')) {
              return 'vendor-qrcode';
            }
            if (id.includes('/src/data/toolDetails')) {
              return 'tool-details';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
