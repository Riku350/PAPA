import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'कुछ तकनीकी त्रुटि हुई है।',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-green-200 bg-green-50/40 p-6 text-center">
            <h2 className="text-xl font-bold text-slate-900">क्षमा करें, पेज लोड करने में समस्या आई</h2>
            <p className="mt-2 text-sm text-slate-600">
              कृपया पेज को पुनः लोड करें। यदि समस्या बनी रहे तो कृपया 9955640355 पर संपर्क करें।
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800 transition-colors"
            >
              पेज पुनः लोड करें
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
