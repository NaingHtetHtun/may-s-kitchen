import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RotateCcw, AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex items-center justify-center p-8">
          <div className="max-w-md w-full text-center bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-red-900/20">
            <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-10 h-10 text-[#d32f2f]" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Oops! May spilled the spices 😅
            </h2>
            <p className="text-slate-600 dark:text-gray-400 mb-8">
              Something unexpected happened in the kitchen. Let's try resetting the stove.
            </p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex items-center gap-2 bg-[#d32f2f] text-white px-8 py-3 rounded-2xl font-bold hover:bg-[#b71c1c] transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
          </div>
        </div>
      );
    }

    // Fix: access children via this.props.children
    return this.props.children;
  }
}
