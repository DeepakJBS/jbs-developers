import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Application boundary caught error:', error);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
    window.location.hash = '#home';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] px-6 py-16">
          <div className="max-w-md w-full bg-white border border-[#E4DFD5] p-8 text-center">
            <AlertTriangle className="w-8 h-8 text-[#F36F21] mx-auto mb-4" aria-hidden="true" />
            <h1 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#4F4D47] mb-6 leading-relaxed">
              We ran into a display issue while loading this section. Please reload the view to continue.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 bg-[#0B1F3A] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#132D52] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
