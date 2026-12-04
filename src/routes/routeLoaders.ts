import { createElement, lazy, type ComponentType } from 'react';
import { getRuntimeBasePath } from '../utils/paths';
import { preloadAllToolModules, preloadToolBySlug } from '../components/tools/ToolRenderer';

type PageModule = Record<string, ComponentType>;
type PageModuleLoader = () => Promise<PageModule>;

const loadAllToolsPage: PageModuleLoader = () =>
  import('../pages/AllToolsPage') as Promise<PageModule>;
const loadToolDetailPage: PageModuleLoader = () =>
  import('../pages/ToolDetailPage') as Promise<PageModule>;
const loadAboutPage: PageModuleLoader = () =>
  import('../pages/AboutPage') as Promise<PageModule>;
const loadContactPage: PageModuleLoader = () =>
  import('../pages/ContactPage') as Promise<PageModule>;
const loadReviewsPage: PageModuleLoader = () =>
  import('../pages/ReviewsPage') as Promise<PageModule>;
const loadAdminReviewsPage: PageModuleLoader = () =>
  import('../pages/AdminReviewsPage') as Promise<PageModule>;
const loadSitemapPage: PageModuleLoader = () =>
  import('../pages/SitemapPage') as Promise<PageModule>;
const loadLegalPages: PageModuleLoader = () =>
  import('../pages/LegalPages') as Promise<PageModule>;

const ALL_ROUTE_LOADERS: ReadonlyArray<PageModuleLoader> = [
  loadAllToolsPage,
  loadToolDetailPage,
  loadAboutPage,
  loadContactPage,
  loadReviewsPage,
  loadAdminReviewsPage,
  loadSitemapPage,
  loadLegalPages,
];

const resolvedRouteModules = new Map<PageModuleLoader, PageModule>();

async function ensureRouteModuleLoaded(loader: PageModuleLoader): Promise<PageModule> {
  const cached = resolvedRouteModules.get(loader);
  if (cached) return cached;
  const mod = await loader();
  resolvedRouteModules.set(loader, mod);
  return mod;
}

export function createSplitRoute(loader: PageModuleLoader, exportName: string): ComponentType {
  const LazyComp = lazy(async () => {
    const mod = await ensureRouteModuleLoaded(loader);
    return { default: mod[exportName] };
  });

  return function SplitRoutePage() {
    const resolved = resolvedRouteModules.get(loader);
    if (resolved) {
      const SyncComp = resolved[exportName];
      return createElement(SyncComp);
    }
    return createElement(LazyComp);
  };
}

export const SplitAllToolsPage = createSplitRoute(loadAllToolsPage, 'AllToolsPage');
export const SplitToolDetailPage = createSplitRoute(loadToolDetailPage, 'ToolDetailPage');
export const SplitAboutPage = createSplitRoute(loadAboutPage, 'AboutPage');
export const SplitContactPage = createSplitRoute(loadContactPage, 'ContactPage');
export const SplitReviewsPage = createSplitRoute(loadReviewsPage, 'ReviewsPage');
export const SplitAdminReviewsPage = createSplitRoute(loadAdminReviewsPage, 'AdminReviewsPage');
export const SplitSitemapPage = createSplitRoute(loadSitemapPage, 'SitemapPage');
export const SplitPrivacyPolicyPage = createSplitRoute(loadLegalPages, 'PrivacyPolicyPage');
export const SplitTermsPage = createSplitRoute(loadLegalPages, 'TermsPage');
export const SplitDisclaimerPage = createSplitRoute(loadLegalPages, 'DisclaimerPage');
export const SplitNotFoundPage = createSplitRoute(loadLegalPages, 'NotFoundPage');

function stripRuntimeBase(pathname: string): string {
  const base = getRuntimeBasePath();
  let rel = pathname;
  if (base !== '/' && rel.startsWith(base.slice(0, -1))) {
    rel = rel.slice(base.length - 1) || '/';
  }
  return rel.startsWith('/') ? rel : `/${rel}`;
}

export async function preloadRouteForPath(pathname: string): Promise<void> {
  const clean = stripRuntimeBase(pathname).replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '/index.html') {
    return;
  }
  if (clean === '/tools') {
    await ensureRouteModuleLoaded(loadAllToolsPage);
    return;
  }
  if (clean.startsWith('/tools/')) {
    const slug = clean.slice('/tools/'.length).split('/')[0] || '';
    await Promise.all([
      ensureRouteModuleLoaded(loadToolDetailPage),
      preloadToolBySlug(slug),
    ]);
    return;
  }
  if (clean === '/about') {
    await ensureRouteModuleLoaded(loadAboutPage);
    return;
  }
  if (clean === '/contact') {
    await ensureRouteModuleLoaded(loadContactPage);
    return;
  }
  if (clean === '/reviews') {
    await ensureRouteModuleLoaded(loadReviewsPage);
    return;
  }
  if (clean === '/admin/reviews') {
    await ensureRouteModuleLoaded(loadAdminReviewsPage);
    return;
  }
  if (clean === '/sitemap') {
    await ensureRouteModuleLoaded(loadSitemapPage);
    return;
  }
  await ensureRouteModuleLoaded(loadLegalPages);
}

export async function preloadAllSsrModules(): Promise<void> {
  await Promise.all([
    ...ALL_ROUTE_LOADERS.map((loader) => ensureRouteModuleLoaded(loader)),
    preloadAllToolModules(),
  ]);
}
