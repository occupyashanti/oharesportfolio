import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap detail-shell">
      <div className="detail-header">
        <h1>Page not found</h1>
        <p className="detail-lead">
          The page you requested does not exist or has moved.
        </p>
        <div className="hero-actions">
          <Link className="btn primary" href="/">
            Back to portfolio
          </Link>
          <Link className="text-link" href="/#work">
            View selected work
          </Link>
        </div>
      </div>
    </div>
  );
}
