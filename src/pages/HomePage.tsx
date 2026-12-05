import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Code2, Compass, Search } from 'lucide-react';
import {
  ALL_TOOLS,
  POPULAR_TOOLS,
  TOOL_CATEGORIES,
  getCategoryById,
  type ToolCategoryId,
} from '../data/tools';
import { SITE_CONFIG } from '../data/site';
import { usePageMeta } from '../utils/seo';
import { useAiChat } from '../context/AiChatContext';
import { ToolIcon } from '../components/ToolIcon';
import { HomeReviewsPreview } from '../components/HomeReviewsPreview';

export function HomePage() {
  const navigate = useNavigate();
  const { openChat } = useAiChat();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolCategoryId>('all');

  const visibleTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    if (!q && selectedCategory === 'all') {
      return POPULAR_TOOLS.slice(0, 9);
    }

    return ALL_TOOLS.filter((tool) => {
      if (selectedCategory !== 'all' && tool.categoryId !== selectedCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  usePageMeta({
    title: SITE_CONFIG.homeTitle,
    description: SITE_CONFIG.description,
    path: '/',
  });

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (visibleTools.length === 1 && trimmed) {
      navigate(visibleTools[0].path);
      return;
    }
    const section = document.getElementById('tools-listing');
    if (trimmed && section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (trimmed) {
      navigate(`/tools/?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/tools/');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const isFiltered = selectedCategory !== 'all' || searchQuery.trim().length > 0;
  const activeCategoryObj =
    selectedCategory !== 'all' ? getCategoryById(selectedCategory) : null;

  return (
    <div>
      {/* Hero / Welcome Section with Prominent Tool Search */}
      <section className="bg-white border-b border-[#DCE5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-sm font-semibold text-[#09696C] tracking-wide mb-2.5">
              {SITE_CONFIG.tagline}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#12345A] tracking-tight leading-[1.12] [text-wrap:balance]">
              Free Online Calculators &amp; Everyday Utilities
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#465C78] leading-relaxed max-w-2xl mx-auto">
              Use {ALL_TOOLS.length} browser-based tools for calculations, finance math, writing, dates, unit conversions, productivity, and web formatting—with instant results and no sign-ups.
            </p>

            {/* Prominent Hero Search Bar */}
            <form
              onSubmit={handleHeroSearchSubmit}
              role="search"
              aria-label="Search TooloraHub tools"
              className="mt-7 max-w-xl mx-auto flex items-center bg-[#F8FBFF] border border-[#C8D7E8] focus-within:bg-white focus-within:border-[#16C6C9] focus-within:ring-2 focus-within:ring-[#16C6C9]/20 rounded-xl p-1.5"
            >
              <Search className="w-4 h-4 text-[#09696C] ml-3 shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${ALL_TOOLS.length} tools — percentage, EMI, word counter, JSON...`}
                aria-label="Search all tools"
                className="w-full h-11 sm:h-10 px-3 bg-transparent text-base sm:text-sm text-[#10243E] placeholder:text-[#506580] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-2.5 py-2 text-xs font-medium text-[#5B708B] hover:text-[#12345A]"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="h-11 sm:h-10 px-4 sm:px-5 rounded-lg bg-[#12345A] text-white text-xs sm:text-sm font-semibold hover:bg-[#1A4678] transition-colors whitespace-nowrap shrink-0"
              >
                Find Tool
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/tools/"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] transition-colors whitespace-nowrap"
              >
                <span>Browse All {ALL_TOOLS.length} Tools</span>
                <ArrowRight className="w-4 h-4 text-[#16C6C9]" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openChat()}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-[#C8D7E8] bg-[#F8FBFF] text-[#12345A] text-sm font-semibold hover:border-[#16C6C9] hover:bg-white transition-colors whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#09696C]" aria-hidden="true" />
                <span>Open Tool Help</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#4B617D]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#09696C]" aria-hidden="true" />
                {ALL_TOOLS.length} Free Tools
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#09696C]" aria-hidden="true" />
                {TOOL_CATEGORIES.length} Categories
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#09696C]" aria-hidden="true" />
                Runs Locally in Browser
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Tool Categories & Popular / Filtered Tools Grid */}
      <section
        id="tools-listing"
        aria-labelledby="tools-listing-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="tools-listing-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-[#12345A]"
            >
              {searchQuery.trim()
                ? `Search Results (${visibleTools.length})`
                : activeCategoryObj
                  ? `${activeCategoryObj.name} (${visibleTools.length})`
                  : 'Popular Tools & Categories'}
            </h2>
            <p className="mt-1 text-sm sm:text-base text-[#4B617D]">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Select a category below to browse tools directly, or open the full directory.'}
            </p>
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs sm:text-sm font-semibold text-[#12345A] hover:text-[#09696C] underline underline-offset-2 self-start sm:self-auto"
            >
              Reset filter
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-7" role="group" aria-label="Filter tools by category">
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#12345A] text-white'
                : 'bg-white border border-[#DCE5F0] text-[#39506B] hover:border-[#16C6C9]'
            }`}
          >
            Popular Tools
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#12345A] text-white'
                  : 'bg-white border border-[#DCE5F0] text-[#39506B] hover:border-[#16C6C9]'
              }`}
            >
              {cat.shortName} ({cat.toolCount})
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        {visibleTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleTools.map((tool) => {
              const cat = getCategoryById(tool.categoryId);
              return (
                <Link
                  key={tool.id}
                  to={tool.path}
                  className="group flex flex-col justify-between h-full bg-white rounded-xl border border-[#DCE5F0] p-5 hover:border-[#16C6C9] hover:-translate-y-0.5 transition-all duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-lg bg-[#EEF6FB] text-[#12345A] inline-flex items-center justify-center group-hover:bg-[#12345A] group-hover:text-white transition-colors duration-150">
                        <ToolIcon slug={tool.slug} className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-medium text-[#5B708B]">{cat.shortName}</span>
                    </div>
                    <h3 className="mt-4 font-display font-semibold text-base text-[#12345A] group-hover:text-[#09696C] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4B617D] leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#F0F4F9] inline-flex items-center gap-1.5 text-xs font-semibold text-[#12345A] group-hover:text-[#09696C]">
                    <span>Use Tool</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#09696C] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#DCE5F0] p-8 text-center space-y-3">
            <p className="text-sm sm:text-base text-[#4B617D]">
              No tools matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678]"
              >
                Reset Search
              </button>
              <button
                type="button"
                onClick={() => openChat(searchQuery || 'Help me find the right tool')}
                className="px-4 py-2 rounded-lg border border-[#C8D7E8] bg-white text-[#12345A] text-sm font-semibold hover:border-[#16C6C9]"
              >
                Search Tool Help Guide
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#DCE5F0]">
          <p className="text-xs sm:text-sm text-[#4B617D] tabular-nums">
            Showing {visibleTools.length} of {ALL_TOOLS.length} total tools across {TOOL_CATEGORIES.length} categories.
          </p>
          <Link
            to="/tools/"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] transition-colors whitespace-nowrap"
          >
            <span>Open Full {ALL_TOOLS.length}-Tool Directory</span>
            <ArrowRight className="w-4 h-4 text-[#16C6C9]" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Compact Homepage Reviews Section (Immediately After Tools Grid) */}
      <HomeReviewsPreview />

      {/* Developer Information — Muhammad Subhan (Before Footer) */}
      <section
        id="developer-info"
        aria-labelledby="developer-info-heading"
        className="border-t border-[#DCE5F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="bg-white rounded-2xl border border-[#DCE5F0] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-5 max-w-3xl">
              <div
                aria-hidden="true"
                className="w-14 h-14 rounded-xl bg-[#12345A] text-[#16C6C9] inline-flex items-center justify-center shrink-0"
              >
                <Code2 className="w-7 h-7" />
              </div>

              <div className="space-y-2.5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#09696C]">
                    Developer of TooloraHub
                  </p>
                  <h2
                    id="developer-info-heading"
                    className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#12345A]"
                  >
                    {SITE_CONFIG.developer.name}
                  </h2>
                  <p className="text-sm font-medium text-[#4B617D]">
                    Website Developer &amp; Creator of TooloraHub
                  </p>
                </div>

                <p className="text-sm text-[#39506B] leading-relaxed">
                  {SITE_CONFIG.developer.name} brings 6 years of experience in web development and digital tools, building clean, reliable utilities designed for everyday speed and clarity.
                </p>

                <ul className="space-y-1.5 text-sm text-[#39506B]">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#09696C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>6 years of experience in web development and digital tools.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#09696C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Focused on building useful, simple, accessible, and user-friendly online tools.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#09696C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Dedicated to improving TooloraHub&apos;s performance, usability, and functionality.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap md:flex-col items-stretch sm:items-center md:items-end gap-3 shrink-0">
              <Link
                to="/about/"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] transition-colors whitespace-nowrap"
              >
                <span>About the Developer</span>
                <ArrowRight className="w-4 h-4 text-[#16C6C9]" aria-hidden="true" />
              </Link>
              <Link
                to="/contact/"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-[#C8D7E8] bg-[#F8FBFF] text-[#12345A] text-sm font-semibold hover:border-[#16C6C9] hover:bg-white transition-colors whitespace-nowrap"
              >
                <span>Contact {SITE_CONFIG.developer.name}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
