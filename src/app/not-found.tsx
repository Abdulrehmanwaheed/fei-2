import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <span className="text-8xl font-bold tracking-tight text-brand-border">404</span>
      <h1 className="mt-6 text-2xl font-semibold text-text-primary">
        Page not found
      </h1>
      <p className="mt-2 text-text-secondary">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-lg bg-accent-red px-6 py-3 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-red-hover"
      >
        Back to Home
      </Link>
    </div>
  );
}
