import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Minus,
  Search,
  X,
} from 'lucide-react';
import {
  TOOLORA_ASSISTANT_GREETING,
  TOOLORA_ASSISTANT_NAME,
  TOOLORA_ASSISTANT_SUBTITLE,
  TOOLORA_SUGGESTED_QUESTIONS,
  TOOL_KNOWLEDGE_DATABASE,
  type ToolKnowledgeEntry,
} from '../data/knowledgeBase';
import { ALL_TOOLS, TOOL_CATEGORIES, type ToolCategoryId } from '../data/tools';
import { useAiChat } from '../context/AiChatContext';
import { searchToolHelpEntries } from '../utils/assistantEngine';
import { ToolIcon } from './ToolIcon';

export function TooloraAiChat() {
  const { isOpen, openChat, toggleChat, closeChat, queuedPrompt, clearQueuedPrompt } = useAiChat();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolCategoryId>('all');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, isMinimized]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeChat();
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeChat]);

  useEffect(() => {
    if (!isOpen || !queuedPrompt) return;
    const incoming = queuedPrompt.trim();
    clearQueuedPrompt();
    setIsMinimized(false);
    setSelectedCategory('all');

    const exactTool = TOOL_KNOWLEDGE_DATABASE.find(
      (item) =>
        item.name.toLowerCase() === incoming.toLowerCase() ||
        item.slug.toLowerCase() === incoming.toLowerCase()
    );
    if (exactTool) {
      setSelectedSlug(exactTool.slug);
      setQuery('');
      return;
    }

    if (incoming.toLowerCase() === 'help me find the right tool') {
      setSelectedSlug(null);
      setQuery('');
      return;
    }

    setSelectedSlug(null);
    setQuery(incoming);
  }, [isOpen, queuedPrompt, clearQueuedPrompt]);

  useEffect(() => {
    scrollAreaRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedSlug, selectedCategory]);

  const matchingEntries = useMemo(
    () => searchToolHelpEntries(query, selectedCategory),
    [query, selectedCategory]
  );

  const selectedEntry: ToolKnowledgeEntry | null = useMemo(() => {
    if (!selectedSlug) return null;
    return TOOL_KNOWLEDGE_DATABASE.find((entry) => entry.slug === selectedSlug) ?? null;
  }, [selectedSlug]);

  const relatedEntries: ToolKnowledgeEntry[] = useMemo(() => {
    if (!selectedEntry) return [];
    return selectedEntry.relatedToolSlugs
      .map((slug) => TOOL_KNOWLEDGE_DATABASE.find((entry) => entry.slug === slug))
      .filter((entry): entry is ToolKnowledgeEntry => Boolean(entry));
  }, [selectedEntry]);

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedSlug(null);
    searchInputRef.current?.focus();
  };

  return (
    <>
      {/* Minimized Compact Bar */}
      {isOpen && isMinimized && (
        <div
          role="region"
          aria-label={`Minimized ${TOOLORA_ASSISTANT_NAME}`}
          className="fixed bottom-20 right-3 sm:right-6 z-50 w-[min(320px,calc(100vw-1.5rem))] bg-[#12345A] text-white rounded-xl border border-[#2B5D96] shadow-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
        >
          <button
            type="button"
            onClick={() => {
              setIsMinimized(false);
              openChat();
            }}
            className="flex items-center gap-2 min-w-0 text-left flex-1"
          >
            <BookOpen className="w-4 h-4 text-[#16C6C9] shrink-0" aria-hidden="true" />
            <span className="font-display font-semibold text-xs sm:text-sm truncate">
              {selectedEntry ? selectedEntry.name : `${TOOLORA_ASSISTANT_NAME} (${ALL_TOOLS.length} Tools)`}
            </span>
          </button>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setIsMinimized(false)}
              aria-label={`Expand ${TOOLORA_ASSISTANT_NAME}`}
              title="Expand tool guide"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#C1D0E1] hover:text-white hover:bg-[#1A4678]"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMinimized(false);
                closeChat();
                triggerRef.current?.focus();
              }}
              aria-label={`Close ${TOOLORA_ASSISTANT_NAME}`}
              title="Close tool guide"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#C1D0E1] hover:text-white hover:bg-[#1A4678]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Static Tool-Help Guide Panel */}
      {isOpen && !isMinimized && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={`${TOOLORA_ASSISTANT_NAME} — ${TOOLORA_ASSISTANT_SUBTITLE}`}
          className="fixed bottom-20 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[420px] max-h-[min(640px,calc(100dvh-6.5rem))] flex flex-col bg-white rounded-2xl border border-[#C8D7E8] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#12345A] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-[#1A4678] border border-[#2B5D96] text-[#16C6C9] inline-flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display font-bold text-sm text-white truncate">
                  {TOOLORA_ASSISTANT_NAME}
                </h2>
                <p className="text-[11px] text-[#DCE6F2] truncate">{TOOLORA_ASSISTANT_SUBTITLE}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setIsMinimized(true)}
                aria-label={`Minimize ${TOOLORA_ASSISTANT_NAME}`}
                title="Minimize tool guide"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#C1D0E1] hover:text-white hover:bg-[#1A4678] transition-colors"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  closeChat();
                  triggerRef.current?.focus();
                }}
                aria-label={`Close ${TOOLORA_ASSISTANT_NAME}`}
                title="Close tool guide"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#C1D0E1] hover:text-white hover:bg-[#1A4678] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Static Search Bar & Category Filter */}
          <div className="p-3 bg-[#F8FBFF] border-b border-[#DCE5F0] space-y-2.5 shrink-0">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#09696C] absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="toolora-help-search" className="sr-only">
                Search all {ALL_TOOLS.length} tools in the help guide
              </label>
              <input
                id="toolora-help-search"
                ref={searchInputRef}
                type="search"
                value={query}
                maxLength={120}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedSlug(null);
                }}
                placeholder={`Search ${ALL_TOOLS.length} tools (e.g. EMI, clean text, QR)...`}
                className="w-full h-10 pl-9 pr-14 rounded-xl border border-[#C8D7E8] bg-white text-sm text-[#10243E] placeholder:text-[#506580] focus:outline-none focus:border-[#16C6C9]"
              />
              {(query || selectedCategory !== 'all' || selectedSlug) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="absolute right-2.5 text-xs font-semibold text-[#09696C] hover:text-[#12345A]"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5" role="group" aria-label="Filter tools by category">
              <button
                type="button"
                aria-pressed={selectedCategory === 'all' && !selectedSlug}
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSlug(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === 'all' && !selectedSlug
                    ? 'bg-[#12345A] text-white'
                    : 'bg-white border border-[#D4E0EE] text-[#39506B] hover:border-[#16C6C9]'
                }`}
              >
                All ({ALL_TOOLS.length})
              </button>
              {TOOL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selectedCategory === cat.id && !selectedSlug}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedSlug(null);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === cat.id && !selectedSlug
                      ? 'bg-[#12345A] text-white'
                      : 'bg-white border border-[#D4E0EE] text-[#39506B] hover:border-[#16C6C9]'
                  }`}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Static Guide Body */}
          <div
            ref={scrollAreaRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-white"
          >
            {selectedEntry ? (
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setSelectedSlug(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#09696C] hover:text-[#12345A]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to tool list</span>
                </button>

                <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#12345A] text-[#16C6C9] inline-flex items-center justify-center shrink-0">
                      <ToolIcon slug={selectedEntry.slug} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#09696C]">
                        {selectedEntry.category}
                      </p>
                      <h3 className="font-display font-bold text-base text-[#12345A]">
                        {selectedEntry.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#39506B] leading-relaxed">
                    {selectedEntry.purpose}
                  </p>

                  {selectedEntry.features.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-[#E6EEF7]">
                      <h4 className="text-xs font-semibold text-[#12345A]">Key Features</h4>
                      <ul className="space-y-1">
                        {selectedEntry.features.slice(0, 4).map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#4B617D] leading-relaxed"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#09696C] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-1.5 pt-2 border-t border-[#E6EEF7]">
                    <h4 className="text-xs font-semibold text-[#12345A]">How to Use</h4>
                    <ol className="space-y-1">
                      {selectedEntry.howToUse.slice(0, 4).map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#4B617D] leading-relaxed"
                        >
                          <span className="font-mono font-semibold text-[#09696C] shrink-0">
                            {idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {selectedEntry.example && (
                    <div className="rounded-lg border border-[#DCE5F0] bg-white p-3 space-y-1">
                      <div className="text-[11px] font-semibold text-[#09696C]">
                        Example: {selectedEntry.example.label}
                      </div>
                      <p className="font-mono text-[11px] text-[#12345A] break-words">
                        Input: {selectedEntry.example.input}
                      </p>
                      <p className="font-mono text-[11px] text-[#39506B] break-words">
                        Result: {selectedEntry.example.output}
                      </p>
                    </div>
                  )}

                  <div className="pt-1 flex flex-wrap gap-2">
                    <Link
                      to={selectedEntry.url}
                      onClick={() => closeChat()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#12345A] text-white text-xs font-semibold hover:bg-[#1A4678] transition-colors"
                    >
                      <span>Open {selectedEntry.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#16C6C9]" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/tools/?category=${selectedEntry.categoryId}`}
                      onClick={() => closeChat()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#C8D7E8] bg-white text-[#12345A] text-xs font-semibold hover:border-[#16C6C9] transition-colors"
                    >
                      <span>More {selectedEntry.shortCategory}</span>
                    </Link>
                  </div>
                </div>

                {relatedEntries.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5B708B]">
                      Related Tools
                    </h4>
                    <div className="space-y-1.5">
                      {relatedEntries.map((rel) => (
                        <button
                          key={rel.slug}
                          type="button"
                          onClick={() => setSelectedSlug(rel.slug)}
                          className="w-full text-left flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#E6EEF7] hover:border-[#16C6C9] hover:bg-[#F8FBFF] transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#12345A] truncate">
                              {rel.name}
                            </div>
                            <div className="text-[11px] text-[#5B708B] truncate">
                              {rel.description}
                            </div>
                          </div>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 text-[#09696C] shrink-0"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {!query.trim() && selectedCategory === 'all' && (
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#4B617D] leading-relaxed">
                      {TOOLORA_ASSISTANT_GREETING}
                    </p>
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B708B]">
                        Quick Lookups
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {TOOLORA_SUGGESTED_QUESTIONS.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              const exact = TOOL_KNOWLEDGE_DATABASE.find(
                                (t) => t.name.toLowerCase() === item.toLowerCase()
                              );
                              if (exact) {
                                setSelectedSlug(exact.slug);
                              } else {
                                setQuery(item);
                              }
                            }}
                            className="text-left text-xs font-medium text-[#12345A] bg-[#F8FBFF] border border-[#C8D7E8] hover:border-[#16C6C9] hover:bg-[#EEF6FB] rounded-lg px-2.5 py-1.5 transition-colors"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#5B708B]">
                    <span className="font-semibold text-[#12345A]">
                      {matchingEntries.length}{' '}
                      {matchingEntries.length === 1 ? 'matching tool' : 'matching tools'}
                    </span>
                    <span>Select a tool for step-by-step help</span>
                  </div>

                  {matchingEntries.length > 0 ? (
                    <div className="space-y-2">
                      {matchingEntries.map((entry) => (
                        <div
                          key={entry.slug}
                          className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] hover:border-[#16C6C9] hover:bg-white p-3 transition-colors space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedSlug(entry.slug)}
                              className="flex items-start gap-2.5 text-left min-w-0 flex-1"
                            >
                              <span className="w-8 h-8 rounded-lg bg-[#EEF6FB] text-[#12345A] inline-flex items-center justify-center shrink-0 mt-0.5">
                                <ToolIcon slug={entry.slug} className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="font-display font-semibold text-xs sm:text-sm text-[#12345A] truncate">
                                  {entry.name}
                                </div>
                                <p className="text-xs text-[#4B617D] line-clamp-2 leading-relaxed">
                                  {entry.description}
                                </p>
                              </div>
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#E6EEF7]">
                            <button
                              type="button"
                              onClick={() => setSelectedSlug(entry.slug)}
                              className="text-[11px] font-semibold text-[#09696C] hover:text-[#12345A]"
                            >
                              View Guide &amp; Example
                            </button>
                            <Link
                              to={entry.url}
                              onClick={() => closeChat()}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#12345A] hover:text-[#09696C]"
                            >
                              <span>Open Tool</span>
                              <ArrowUpRight className="w-3 h-3 text-[#09696C]" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#DCE5F0] bg-[#FAFBFD] p-5 text-center space-y-2">
                      <p className="text-xs sm:text-sm text-[#4B617D]">
                        No tools matched &ldquo;{query}&rdquo;. Try keywords like percentage, EMI, spaces, JSON, QR, or date.
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-3.5 py-1.5 rounded-lg bg-[#12345A] text-white text-xs font-semibold hover:bg-[#1A4678]"
                      >
                        Show All {ALL_TOOLS.length} Tools
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Footer Quick Navigation */}
          <div className="px-4 py-2.5 bg-[#F8FBFF] border-t border-[#DCE5F0] flex items-center justify-between gap-2 text-[11px] text-[#5B708B] shrink-0">
            <span>100% static browser lookup</span>
            <div className="flex items-center gap-3">
              <Link
                to="/tools/"
                onClick={() => closeChat()}
                className="font-semibold text-[#12345A] hover:text-[#09696C]"
              >
                All Tools
              </Link>
              <Link
                to="/sitemap/"
                onClick={() => closeChat()}
                className="font-semibold text-[#12345A] hover:text-[#09696C]"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Floating Tool Help Trigger */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          if (isOpen && isMinimized) {
            setIsMinimized(false);
          } else {
            toggleChat();
          }
        }}
        aria-expanded={isOpen && !isMinimized}
        aria-label={
          isOpen && !isMinimized ? `Close ${TOOLORA_ASSISTANT_NAME}` : `Open ${TOOLORA_ASSISTANT_NAME}`
        }
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#12345A] text-white border border-[#244E7E] shadow-lg hover:bg-[#1A4678] hover:border-[#16C6C9] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C6C9]"
      >
        <span className="w-7 h-7 rounded-full bg-[#16C6C9]/20 text-[#16C6C9] inline-flex items-center justify-center shrink-0">
          {isOpen && !isMinimized ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <BookOpen className="w-4 h-4" aria-hidden="true" />
          )}
        </span>
        <span className="font-display font-semibold text-sm whitespace-nowrap">
          {isOpen && !isMinimized ? 'Close Tool Guide' : 'Toolora Help'}
        </span>
      </button>
    </>
  );
}
