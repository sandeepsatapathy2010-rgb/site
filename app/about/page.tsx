import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="A leader who still thinks like an engineer."
        lede={profile.summary}
      />

      <section className="border-b border-line py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <p className="kicker">Profile</p>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
                  Role
                </dt>
                <dd className="mt-2 text-lg">{profile.title}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
                  Company
                </dt>
                <dd className="mt-2 text-lg">{profile.company}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
                  Location
                </dt>
                <dd className="mt-2 text-lg">{profile.location}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
                  Education
                </dt>
                <dd className="mt-2 text-lg">{profile.education.degree}</dd>
                <dd className="text-muted">{profile.education.school}</dd>
                <dd className="text-muted">{profile.education.years}</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.08} className="space-y-6 text-lg leading-8 text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="kicker">Focus</p>
            <h2 className="display-xl mt-4 text-4xl sm:text-5xl">Where the work lives.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {profile.focus.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.05}>
                <article className="h-full border border-line bg-panel p-7">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-lime">
                    0{index + 1}
                  </p>
                  <h3 className="mt-5 font-display text-3xl tracking-tight">
                    {item.label}
                  </h3>
                  <p className="mt-4 leading-7 text-muted">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="kicker">Capability</p>
            <h2 className="display-xl mt-4 text-4xl sm:text-5xl">The stack behind the seat.</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {Object.entries(profile.skills).map(([group, items]) => (
              <Reveal key={group}>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-lime">
                  {group}
                </p>
                <ul className="mt-4 space-y-2 text-muted">
                  {items.map((item) => (
                    <li key={item} className="border-b border-line py-2 text-bone">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="kicker">Certifications</p>
            <ul className="mt-8 space-y-3">
              {profile.certifications.map((item) => (
                <li
                  key={item}
                  className="border border-line bg-panel px-5 py-4 text-lg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="kicker">Languages</p>
            <ul className="mt-8 space-y-3">
              {profile.languages.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between border border-line bg-panel px-5 py-4"
                >
                  <span className="text-lg">{item.name}</span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    {item.level}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
