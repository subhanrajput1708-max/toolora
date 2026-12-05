import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { BookOpen, X } from 'lucide-react';
import { useAiChat } from '../context/AiChatContext';
import { Header } from './Header';
import { Footer } from './Footer';

const loadTooloraAiChat = () =>
  import('./TooloraAiChat').then((m) => ({ default: m.TooloraAiChat }));

const TooloraAiChat = lazy(loadTooloraAiChat);

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, search, hash, key } = useLocation();
  const { isOpen, isMinimized, setIsMinimized, toggleChat } = useAiChat();
  const [mounted, setMounted] = useState(false);
  const [hasLoadedGuide, setHasLoadedGuide] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen && !hasLoadedGuide) {
      setHasLoadedGuide(true);
    }
  }, [isOpen, hasLoadedGuide]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search, hash, key]);

  const panelVisible = isOpen && !isMinimized;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FC] text-[#10243E] dark:bg-[#0B1726] dark:text-[#F1F5F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#12345A] dark:focus:bg-[#1B497D] focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      {mounted && hasLoadedGuide && (
        <Suspense fallback={null}>
          <TooloraAiChat returnFocusRef={triggerRef} />
        </Suspense>
      )}
      {mounted && (
        <button
          ref={triggerRef}
          type="button"
          onPointerEnter={() => {
            void loadTooloraAiChat();
          }}
          onClick={() => {
            if (isOpen && isMinimized) {
              setIsMinimized(false);
            } else {
              toggleChat();
            }
          }}
          aria-expanded={panelVisible}
          aria-label={panelVisible ? 'Close Toolora Assistant' : 'Open Toolora Assistant'}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#12345A] text-white border border-[#244E7E] shadow-lg hover:bg-[#1A4678] hover:border-[#16C6C9] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16C6C9]"
        >
          <span className="w-7 h-7 rounded-full bg-[#16C6C9]/20 text-[#16C6C9] inline-flex items-center justify-center shrink-0">
            {panelVisible ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            )}
          </span>
          <span className="font-display font-semibold text-sm whitespace-nowrap">
            {panelVisible ? 'Close Tool Guide' : 'Toolora Help'}
          </span>
        </button>
      )}
    </div>
  );
}
