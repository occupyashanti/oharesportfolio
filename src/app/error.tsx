"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="wrap detail-shell">
      <div className="detail-header">
        <h1>Something went wrong</h1>
        <p className="detail-lead">
          An unexpected error occurred while rendering this view.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn primary" onClick={reset}>
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
