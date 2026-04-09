import { Component, type ReactNode, type ErrorInfo } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught:", error, info.componentStack);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="min-h-screen flex items-center justify-center bg-paper">
            <div className="text-center px-6">
              <h1 className="text-3xl font-display font-black mb-3">
                Something went wrong
              </h1>
              <p className="text-ink/50 mb-6">
                We're sorry — please refresh the page or call us at (717) 203-3080.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-brand-blue text-white rounded-full font-bold hover:bg-brand-blue-dark transition-colors"
              >
                Refresh Page
              </button>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
