import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-grid flex min-h-screen items-center pt-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="kicker">404</p>
        <h1 className="display-xl page-title mt-4">This page is offline.</h1>
        <p className="mt-6 text-lg text-muted">
          The route does not exist. Return home or open the career journey.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="btn-primary">
            Home
          </Link>
          <Link href="/journey" className="btn-ghost">
            Journey
          </Link>
        </div>
      </div>
    </section>
  );
}
