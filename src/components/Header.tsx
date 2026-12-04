import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, Monitor, Moon, Search, Sun, X } from 'lucide-react';
import { ALL_TOOLS, getCategoryById } from '../data/tools';
import { SITE_CONFIG } from '../data/site';
import { useTheme, type ThemeMode } from '../context/ThemeContext';
import { ToolIcon } from './ToolIcon';
import { withBase } from '../utils/paths';

const NAV_LINKS = [
  { to: '/', label: 'Home', matchType: 'home' as const },
  { to: '/tools/', label: 'Tools', matchType: 'prefix' as const },
  { to: '/reviews/', label: 'Reviews', matchType: 'prefix' as const },
  { to: '/about/', label: 'About', matchType: 'prefix' as const },
  { to: '/contact/', label: 'Contact', matchType: 'prefix' as const },
];

const THEME_OPTIONS: ReadonlyArray<{
  value: ThemeMode;
  label: string;
  shortLabel: string;
  Icon: typeof Sun;
}> = [
  { value: 'light', label: 'Light theme', shortLabel: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark theme', shortLabel: 'Dark', Icon: Moon },
  { value: 'system', label: 'System default theme', shortLabel: 'System', Icon: Monitor },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, setMode } = useTheme();

  const isNavItemActive = (item: (typeof NAV_LINKS)[number]) => {
    const currentPath = location.pathname.endsWith('/')
      ? location.pathname
      : `${location.pathname}/`;
    if (item.matchType === 'home') {
      return currentPath === '/';
    }
    return currentPath.startsWith(item.to);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const matchingTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_TOOLS.slice(0, 6);
    return ALL_TOOLS.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matchingTools.length > 0 && query.trim()) {
      navigate(matchingTools[0].path);
      setSearchOpen(false);
    } else {
      navigate(`/tools/${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0F1E32]/95 backdrop-blur-sm border-b border-[#DCE5F0] dark:border-[#243E61]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Brand Logo & Name */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg"
            onClick={() => setMobileMenuOpen(false)}
          >
            <img
              src={withBase(SITE_CONFIG.logoPath)}
              alt="TooloraHub logo"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg object-contain bg-white border border-[#E6EEF7] dark:border-[#2D4D76] p-0.5 shrink-0 qr-quiet-zone"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-bold text-lg tracking-tight text-[#12345A] dark:text-[#F1F5F9] whitespace-nowrap">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
            {NAV_LINKS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    active
                      ? 'text-[#12345A] dark:text-white border-[#09696C] dark:border-[#2DD4BF]'
                      : 'text-[#465C78] dark:text-[#C7D6E8] border-transparent hover:text-[#12345A] dark:hover:text-white hover:border-[#B9CDE4] dark:hover:border-[#4D6E96]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Theme Switcher + Search Trigger + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Color theme"
              className="hidden sm:inline-flex items-center p-1 rounded-lg border border-[#D4E0EE] dark:border-[#28456A] bg-[#F8FBFF] dark:bg-[#162C46]"
            >
              {THEME_OPTIONS.map(({ value, label, Icon }) => {
                const active = mode === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setMode(value)}
                    aria-label={label}
                    aria-pressed={active}
                    title={label}
                    className={`w-8 h-8 inline-flex items-center justify-center rounded-md transition-colors ${
                      active
                        ? 'bg-[#12345A] dark:bg-[#2DD4BF] text-white dark:text-[#0B1726]'
                        : 'text-[#465C78] dark:text-[#B9CCE2] hover:text-[#12345A] dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-lg border border-[#D4E0EE] dark:border-[#28456A] bg-[#F8FBFF] dark:bg-[#162C46] text-sm font-medium text-[#12345A] dark:text-[#F1F5F9] hover:border-[#09696C] dark:hover:border-[#2DD4BF] hover:bg-white dark:hover:bg-[#1F3B5E] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4 text-[#09696C] dark:text-[#5EEAD4]" aria-hidden="true" />
              <span className="hidden lg:inline">Search Tools</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4E0EE] dark:border-[#28456A] bg-white dark:bg-[#162C46] text-[#12345A] dark:text-[#F1F5F9] hover:bg-[#F5F8FC] dark:hover:bg-[#1F3B5E] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#DCE5F0] dark:border-[#243E61] bg-white dark:bg-[#0F1E32] px-4 py-3 space-y-2 shadow-sm"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between min-h-[44px] px-3 rounded-lg text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#EEF6FB] dark:bg-[#1A3352] text-[#12345A] dark:text-white'
                        : 'text-[#39506B] dark:text-[#CBD5E1] hover:bg-[#F5F8FC] dark:hover:bg-[#162C46] hover:text-[#12345A] dark:hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#09696C] dark:text-[#5EEAD4]" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#E6EEF7] dark:border-[#243E61] flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-semibold text-[#465C78] dark:text-[#B9CCE2]">Theme</span>
              <div role="group" aria-label="Color theme mobile" className="flex items-center gap-1.5">
                {THEME_OPTIONS.map(({ value, shortLabel, label, Icon }) => {
                  const active = mode === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setMode(value)}
                      aria-label={label}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-[#12345A] dark:bg-[#2DD4BF] text-white dark:text-[#0B1726] border-[#12345A] dark:border-[#2DD4BF]'
                          : 'bg-[#F8FBFF] dark:bg-[#162C46] text-[#39506B] dark:text-[#CBD5E1] border-[#DCE5F0] dark:border-[#28456A]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Quick Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search TooloraHub tools"
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#0C233D]/55 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white dark:bg-[#112238] rounded-xl border border-[#DCE5F0] dark:border-[#28456A] shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 px-4 py-3 border-b border-[#E6EEF7] dark:border-[#28456A]"
            >
              <Search className="w-5 h-5 text-[#09696C] dark:text-[#5EEAD4] shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${ALL_TOOLS.length} tools — word counter, EMI, JSON, password...`}
                aria-label="Search tools"
                className="w-full text-sm sm:text-base text-[#10243E] dark:text-[#F1F5F9] placeholder:text-[#506580] dark:placeholder:text-[#9EB3CC] bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4B617D] dark:text-[#B9CCE2] hover:bg-[#F5F8FC] dark:hover:bg-[#1A3352] hover:text-[#12345A] dark:hover:text-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            <div className="max-h-80 overflow-y-auto divide-y divide-[#F0F4F9] dark:divide-[#243F62]">
              {matchingTools.length > 0 ? (
                matchingTools.map((tool) => {
                  const category = getCategoryById(tool.categoryId);
                  return (
                    <Link
                      key={tool.id}
                      to={tool.path}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F5F8FC] dark:hover:bg-[#1A3352] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-[#EEF6FB] dark:bg-[#1A3352] text-[#12345A] dark:text-[#5EEAD4] inline-flex items-center justify-center shrink-0">
                          <ToolIcon slug={tool.slug} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#12345A] dark:text-[#F1F5F9] truncate">
                            {tool.name}
                          </div>
                          <div className="text-xs text-[#4D627D] dark:text-[#9EB3CC] truncate">
                            {category.shortName} · {tool.shortDescription}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#09696C] dark:text-[#5EEAD4] shrink-0" aria-hidden="true" />
                    </Link>
                  );
                })
              ) : (
                <div className="px-4 py-8 text-center text-sm text-[#4D627D] dark:text-[#9EB3CC]">
                  No tools matched &ldquo;{query}&rdquo;. Try searching for words, EMI, JSON, QR, or date.
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#F8FBFF] dark:bg-[#162C46] border-t border-[#E6EEF7] dark:border-[#28456A] flex items-center justify-between text-xs text-[#4D627D] dark:text-[#9EB3CC]">
              <span>Press Enter to open top match</span>
              <Link
                to="/tools/"
                onClick={() => setSearchOpen(false)}
                className="font-semibold text-[#12345A] dark:text-[#F1F5F9] hover:text-[#09696C] dark:hover:text-[#5EEAD4]"
              >
                View all {ALL_TOOLS.length} tools
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
