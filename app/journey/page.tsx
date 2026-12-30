import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { journey } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Career Journey",
};

export default function JourneyPage() {
  return (
    <>
      <PageHero
        kicker="Career journey"
        title="Sixteen years, one through-line: keep production standing."
        lede="From Oracle administration in Kolkata to cloud operations leadership in San Diego — a career built in layers of depth, then command."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-[0.7rem] hidden w-px bg-line md:block" />
            <div className="space-y-8">
              {journey.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.04}>
                  <article className="relative grid gap-6 border border-line bg-panel p-6 md:grid-cols-[11rem_1fr] md:p-8 md:pl-16">
                    <span className="absolute top-9 left-[0.42rem] hidden h-3 w-3 border border-lime bg-ink md:block" />
                    <div>
                      <p className="font-mono text-sm text-lime">{item.period}</p>
                      <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
                        {item.chapter}
                      </p>
                    </div>
                    <div>
                      <h2 className="font-display text-3xl tracking-tight">
                        {item.role}
                      </h2>
                      <p className="mt-2 text-muted">
                        {item.org} · {item.location}
                      </p>
                      <p className="mt-5 max-w-3xl leading-8 text-bone/90">
                        {item.summary}
                      </p>
                      <ul className="mt-6 space-y-3">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex gap-3 text-muted leading-7"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-lime" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
