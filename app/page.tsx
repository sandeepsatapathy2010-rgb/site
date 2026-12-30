import Link from "next/link";
import { LocalClock } from "@/components/LocalClock";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { journey, portfolio, profile } from "@/lib/profile";

export default function Home() {
  const featuredJourney = journey.slice(0, 4);

  return (
    <>
      <section className="site-grid relative min-h-screen overflow-hidden pt-28">
        <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-lime/10 blur-3xl" />
        <div className="mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl flex-col justify-between px-5 pb-12 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
            <span className="kicker !text-lime">San Diego · Cloud Operations</span>
            <span className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
              <LocalClock />
            </span>
          </div>

          <div className="py-16">
            <p className="mb-6 max-w-xl text-base text-muted sm:text-lg">
              {profile.title} at {profile.company}
            </p>
            <h1 className="display-xl hero-name">
              Sandeep
              <br />
              <span className="text-lime">Satapathy</span>
            </h1>
            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-xl text-lg leading-8 text-muted">
                {profile.summary}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/journey" className="btn-primary">
                  Career journey
                </Link>
                <Link href="/portfolio" className="btn-ghost">
                  Portfolio
                </Link>
                <Link href="/twin" className="btn-ghost">
                  Ask the twin
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="bg-ink px-5 py-6">
                <p className="font-display text-4xl tracking-tight text-lime">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      <section className="border-b border-line py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="kicker">01 / About</p>
            <h2 className="display-xl mt-4 text-5xl sm:text-6xl">
              Built on
              <br />
              production.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl leading-9 text-bone/90">{profile.about[0]}</p>
            <p className="mt-6 text-lg leading-8 text-muted">{profile.about[1]}</p>
            <Link
              href="/about"
              className="mt-8 inline-flex font-mono text-[0.7rem] uppercase tracking-[0.2em] text-lime"
            >
              Read the full profile →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="kicker">02 / Journey</p>
              <h2 className="display-xl mt-4 text-5xl sm:text-6xl">
                From RAC floors
                <br />
                to cloud command.
              </h2>
            </div>
            <Link href="/journey" className="btn-ghost w-fit">
              Full timeline
            </Link>
          </Reveal>

          <div className="mt-14 divide-y divide-line border-y border-line">
            {featuredJourney.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <article className="grid gap-4 py-8 md:grid-cols-[8rem_1fr_1fr] md:items-start">
                  <p className="font-mono text-sm text-lime">{item.year}</p>
                  <div>
                    <h3 className="font-display text-2xl tracking-tight">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-muted">
                      {item.org} · {item.location}
                    </p>
                  </div>
                  <p className="text-muted leading-7">{item.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="kicker">03 / Portfolio</p>
              <h2 className="display-xl mt-4 text-5xl sm:text-6xl">
                Work, reserved
                <br />
                for the record.
              </h2>
            </div>
            <Link href="/portfolio" className="btn-ghost w-fit">
              View portfolio
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {portfolio.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="card-hover block border border-line bg-panel p-7"
                >
                  <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.18em]">
                    <span className="text-lime">{item.index}</span>
                    <span className="text-faint">{item.status}</span>
                  </div>
                  <h3 className="mt-8 font-display text-3xl tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-muted leading-7">{item.summary}</p>
                  <p className="mt-8 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-lime">
                    {item.category}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="border border-line bg-panel px-6 py-12 sm:px-12">
            <p className="kicker">Contact</p>
            <h2 className="display-xl mt-4 max-w-3xl text-5xl sm:text-6xl">
              Let’s talk operations,
              <br />
              reliability, and leadership.
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                LinkedIn profile
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
