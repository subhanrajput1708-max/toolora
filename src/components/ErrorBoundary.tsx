import { Component, type ErrorInfo, type ReactNode } from 'react';
import { withBase } from '../utils/paths';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('TooloraHub render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F5F8FC] px-4 text-[#10243E]">
          <div className="max-w-md w-full bg-white rounded-2xl border border-[#DCE5F0] p-8 text-center space-y-4">
            <h1 className="font-display font-bold text-2xl text-[#12345A]">
              Unable to Display This Page
            </h1>
            <p className="text-sm text-[#4B617D] leading-relaxed">
              Something interrupted loading TooloraHub in your browser. Please reload the page or return to the homepage.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="h-10 px-5 rounded-lg bg-[#12345A] text-white text-sm font-semibold hover:bg-[#1A4678] transition-colors"
              >
                Reload Page
              </button>
              <a
                href={withBase('/')}
                className="inline-flex items-center h-10 px-5 rounded-lg border border-[#C8D7E8] bg-[#F8FBFF] text-[#12345A] text-sm font-semibold hover:border-[#16C6C9]"
              >
                Go Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
