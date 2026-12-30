import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { portfolio } from "@/lib/profile";

type PortfolioItemPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return portfolio.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PortfolioItemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolio.find((entry) => entry.slug === slug);
  return { title: item?.title ?? "Portfolio" };
}

export default async function PortfolioItemPage({
  params,
}: PortfolioItemPageProps) {
  const { slug } = await params;
  const item = portfolio.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <section className="site-grid min-h-screen pt-32 pb-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/portfolio"
            className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-lime"
          >
            ← Portfolio
          </Link>
          <p className="kicker mt-10">
            {item.index} · {item.status}
          </p>
          <h1 className="display-xl page-title mt-5">{item.title}</h1>
          <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
            {item.category}
          </p>
          <p className="mt-8 text-xl leading-9 text-muted">{item.summary}</p>
          <div className="mt-12 border border-line bg-panel p-8">
            <p className="kicker">In preparation</p>
            <p className="mt-4 text-lg leading-8 text-bone/90">{item.intent}</p>
            <p className="mt-6 text-muted leading-7">
              This page is reserved so the portfolio can grow without changing
              the site structure. The full case study will land here.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
