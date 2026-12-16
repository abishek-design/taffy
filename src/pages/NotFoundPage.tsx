import { Button } from '../components/common/Button';

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
        404 · Page Not Found
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--foreground)]">
        This rack is currently empty
      </h1>
      <p className="text-sm sm:text-base text-[var(--muted-foreground)]">
        The page you&apos;re looking for doesn&apos;t exist. Head back to our latest drops or explore Girls &amp; Boys collections.
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-3">
        <Button variant="primary" to="/">
          Back to Home
        </Button>
        <Button variant="outline" to="/collections/new-arrivals-club">
          Shop New Arrivals
        </Button>
      </div>
    </div>
  );
}
