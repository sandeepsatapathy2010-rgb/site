import { Reveal } from "@/components/Reveal";

type PageHeroProps = {
  kicker: string;
  title: string;
  lede: string;
};

export function PageHero({ kicker, title, lede }: PageHeroProps) {
  return (
    <section className="site-grid border-b border-line pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="kicker">{kicker}</p>
          <h1 className="display-xl page-title mt-5 max-w-5xl">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">{lede}</p>
        </Reveal>
      </div>
    </section>
  );
}
