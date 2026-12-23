import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-5xl font-bold text-primary">404</h1>
      <p className="text-muted">This page could not be found.</p>
      <Link
        href="/"
        className="rounded-lg bg-primary px-4 py-2 font-medium text-background transition hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
