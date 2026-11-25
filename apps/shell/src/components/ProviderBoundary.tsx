import { Component, Suspense, type ReactNode } from 'react';

// ProviderBoundary catches the lazy() rejection that fires when a provider's
// remoteEntry.js can't be fetched (provider not running, network error,
// etc.). Without it any one missing provider unmounts the whole consumer
// tree. React has no built-in functional error boundary so this is a class.
export class ProviderBoundary extends Component<
  { children: ReactNode; name: string },
  { error: Error | null }
> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div
          role="alert"
          className="max-w-140px rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <strong>Provider &quot;{this.props.name}&quot; unavailable.</strong>
          <p className="mt-2 wrap-anywhere text-slate-700">
            {this.state.error.message}
          </p>
        </div>
      );
    }
    return (
      <Suspense
        fallback={
          <p
            role="status"
            className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600"
          >
            Loading {this.props.name}…
          </p>
        }
      >
        {this.props.children}
      </Suspense>
    );
  }
}
