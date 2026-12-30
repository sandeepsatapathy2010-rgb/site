import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TwinChat } from "@/components/TwinChat";

export const metadata: Metadata = {
  title: "Digital Twin",
};

export default function TwinPage() {
  return (
    <>
      <PageHero
        kicker="Digital twin"
        title="Ask a career twin, grounded in the record."
        lede="This conversation uses Sandeep's professional profile to answer questions about his roles, technical depth, and path into cloud operations leadership."
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TwinChat />
        </div>
      </section>
    </>
  );
}
