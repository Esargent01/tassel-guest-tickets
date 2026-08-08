import { Component, type ErrorInfo, type ReactNode } from "react";

export type ErrorBoundaryProps = {
  children: ReactNode;
  /** Rendered when a descendant throws; receives a `reset` to clear the error. */
  fallback: (reset: () => void) => ReactNode;
  onReset?: () => void;
  /** When any entry changes while errored, the boundary auto-resets. */
  resetKeys?: unknown[];
};

type ErrorBoundaryState = { error: Error | null };

/**
 * Generic error boundary (React requires a class for this). Isolates a subtree
 * so one failing section can't blank the whole app. No external dependency.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In production this would report to an error-tracking service.
    console.error("ErrorBoundary caught an error:", error, info.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (!this.state.error || !prevProps.resetKeys || !this.props.resetKeys) return;
    const changed = this.props.resetKeys.some((key, i) => key !== prevProps.resetKeys?.[i]);
    if (changed) this.reset();
  }

  reset = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) return this.props.fallback(this.reset);
    return this.props.children;
  }
}
