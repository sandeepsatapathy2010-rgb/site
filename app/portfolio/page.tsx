import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { portfolio } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        kicker="Portfolio"
        title="Case studies, staged for what comes next."
        lede="This gallery is the public record of selected work. Each piece is reserved and will be published as a full case study."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4">
            {portfolio.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.05}>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="card-hover grid gap-6 border border-line bg-panel p-7 md:grid-cols-[6rem_1fr_12rem] md:items-center"
                >
                  <p className="font-display text-4xl text-lime">{item.index}</p>
                  <div>
                    <h2 className="font-display text-3xl tracking-tight">
                      {item.title}
                    </h2>
                    <p className="mt-3 max-w-2xl leading-7 text-muted">
                      {item.summary}
                    </p>
                  </div>
                  <div className="md:text-right">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
                      {item.status}
                    </p>
                    <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-lime">
                      {item.category}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
