import { Component, type ErrorInfo, type ReactNode } from 'react';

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

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('SuriAI runtime boundary caught an error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          className="min-h-screen flex items-center justify-center px-6 py-12"
          style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
        >
          <section
            className="w-full max-w-lg rounded-lg border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <h1 className="font-display text-heading-scale mb-3">
              Something interrupted this page
            </h1>
            <p className="text-body-scale mb-6" style={{ color: 'var(--text-muted)' }}>
              An unexpected error prevented the campaign view from rendering. Reload the page to
              restore the interactive toolkit.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="transition-interactive min-h-[44px] px-5 py-2.5 rounded-md font-semibold text-sm-scale text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Reload page
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
